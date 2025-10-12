import type { CourseData } from "./Course";
import type PersonData from "./Person";

export default interface RegistrationData {
    id?: number;
    person: PersonData,
    course: CourseData,
    active: boolean,
    note?: number,
}
