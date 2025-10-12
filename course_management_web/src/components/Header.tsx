import { Button } from "./Button";
import { setActiveTab } from "../store/slices/navigationSlice";
import { useAppDispatch, useAppSelector } from "../app/hooks";

const TABS = ["Pessoas", "Cursos", "Inscricoes"];

export default function Header() {
    const dispatch = useAppDispatch();
    const activeTabId = useAppSelector(state => state.navigation.activeTabId);

     const handleTabClick = (tabId: string) => {
        dispatch(setActiveTab(tabId)); 
    };

    console.log('activeTabId11', activeTabId);
    

    return (
        <header className="bg-white border-b border-gray-200 shadow-header">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between">

                {/* Logo */}
                <div className="flex justify-center sm:justify-start items-center gap-2 mb-3 sm:mb-0">
                    <span className="text-lg font-bold text-primary">
                        Gerenciador <span className="text-gray-900">de Cursos</span>
                    </span>
                </div>
                {/* Tabs */}
                <nav className="flex justify-center gap-6">
                    {TABS.map((tab) => (
                        <Button
                            key={tab}
                            variant="tab"
                            active={activeTabId  === tab}
                            onClick={() => handleTabClick(tab)}
                        >
                            {tab}
                        </Button>
                    ))}
                </nav>
            </div>
        </header>
    );
}
