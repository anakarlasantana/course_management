export interface CourseData {
    id?: string;
    name: string;
    description?: string | null;
    time: number;
    start_date?: Date | null;
    end_date?: Date | null;
}