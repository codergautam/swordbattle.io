import { GameSessionService } from './game-session.service';

describe('GameSessionService', () => {
  const sessions = {
    query: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };
  const service = new GameSessionService(sessions as any);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('acquires an account lease atomically', async () => {
    sessions.query.mockResolvedValue([{ lease_id: 'lease-id', expires_at: new Date() }]);

    const result = await service.acquire(12, 'server-1', 'client-1');

    expect(result.acquired).toBe(true);
    expect(sessions.query.mock.calls[0][0]).toContain('ON CONFLICT (account_id)');
    expect(sessions.query.mock.calls[0][1][0]).toBe(12);
  });

  it('rejects an account with an unexpired lease', async () => {
    sessions.query.mockResolvedValue([]);
    sessions.findOne.mockResolvedValue({ expiresAt: new Date(Date.now() + 10000) });

    const result = await service.acquire(12, 'server-2', 'client-2');

    expect(result.acquired).toBe(false);
    if ('retryAfterMs' in result) {
      expect(result.retryAfterMs).toBeGreaterThan(0);
    } else {
      throw new Error('Expected the active-session result to include a retry delay');
    }
  });

  it('only renews or releases the matching lease', async () => {
    sessions.update.mockResolvedValue({ affected: 1 });
    sessions.delete.mockResolvedValue({ affected: 0 });

    expect(await service.heartbeat(12, 'lease-id', 'server-1')).toBe(true);
    expect(await service.release(12, 'lease-id', 'server-1')).toBe(false);
  });
});
