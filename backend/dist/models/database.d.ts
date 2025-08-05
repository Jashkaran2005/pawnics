import { Database } from 'sqlite3';
declare class DatabaseManager {
    private static instance;
    private db;
    private constructor();
    static getInstance(): DatabaseManager;
    getDatabase(): Database;
    query<T>(sql: string, params?: any[]): Promise<T[]>;
    run(sql: string, params?: any[]): Promise<{
        lastID: number;
        changes: number;
    }>;
    get<T>(sql: string, params?: any[]): Promise<T | undefined>;
    close(): Promise<void>;
}
export default DatabaseManager;
//# sourceMappingURL=database.d.ts.map