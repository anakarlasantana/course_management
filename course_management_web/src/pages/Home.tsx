import Person from "./People/Person";
import Header from "../components/Header";
import { useAppSelector } from "../app/hooks";
import { selectActiveTabId } from "../store/slices/NavigationSlice";
import type { ComponentType } from "react"; 
import Course from "./Course/Course";
import Registration from "./Registration/Registration";

interface TabRoute {
    id: string;
    label: string;
    component: ComponentType<any>; 
}

const tabRoutes: TabRoute[] = [
    {
        id: "Pessoas",
        label: "Pessoas",
        component: Person,
    },
    {
        id: "Cursos",
        label: "Cursos",
        component: Course,
    },
    {
        id: "Inscrições",
        label: "Inscrições",
        component: Registration,
    },
];

export default function Home() {

    const activeTabId = useAppSelector(selectActiveTabId);
    const ActiveComponent = tabRoutes.find(route => route.id === activeTabId)?.component;
    const ComponentToRender = ActiveComponent || tabRoutes[1].component;


    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main>
                <ComponentToRender />
            </main>
        </div>
    )
}
