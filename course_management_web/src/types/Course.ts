export interface CourseData {
    id?: number;
    name: string;
    description?: string | null;
    time: number;
    start_date?: Date | null;
    end_date?: Date | null;
}