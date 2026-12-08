import {STORAGE_KEYS} from '../config/gameConfig.js';

const DEFAULT_STATS = {
    p1Points: 0,
    p2Points: 0,
    wins: 0,
    losses: 0,
    draws: 0,
    p1Streak: 0,
    p1BestStreak: 0,
    p2Streak: 0,
    p2BestStreak: 0,
};

export class StatsStorage {
    static load() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEYS.PLAYER_STATS);
            return raw ? {...DEFAULT_STATS, ...JSON.parse(raw)} : {...DEFAULT_STATS};
        } catch {
            return {...DEFAULT_STATS};
        }
    }

    static save(stats) {
        try {
            window.localStorage.setItem(STORAGE_KEYS.PLAYER_STATS, JSON.stringify(stats));
        } catch {
            // Ignore storage errors
        }
    }

    static clear() {
        const empty = {...DEFAULT_STATS};
        this.save(empty);
        return empty;
    }
}