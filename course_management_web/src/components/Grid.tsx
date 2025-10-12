import { Edit, Trash2 } from 'lucide-react';

interface GridColumn {
    key: string;
    label: string;
    isAction?: boolean;
    render?: (row: any) => React.ReactNode
}

interface GridProps<T extends Record<string, any>> {
    columns: GridColumn[];
    data: T[];
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
    isLoading?: boolean;
}

export default function Grid<T extends Record<string, any>>({ columns, data, onEdit, onDelete, isLoading }: GridProps<T>) {

    return (
        <div className="data-grid-wrapper overflow-x-auto relative">
            <table className="min-w-full border-collapse hidden sm:table">
                <thead className="data-grid-header">
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key} className="data-grid-cell">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white">
                    {isLoading ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-6">
                                <div className="flex justify-center items-center">
                                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                                </div>
                            </td>
                        </tr>
                    ) : data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="text-center py-6 text-sm text-gray-500">
                                Nenhum dado encontrado.
                            </td>
                        </tr>
                    ) : (
                        data.map((item, rowIndex) => (
                            <tr
                                key={rowIndex}
                                className="data-grid-row hover:bg-gray-50 transition duration-150"
                            >
                                {columns.map((col, colIndex) => (
                                    <td
                                        key={col.key + colIndex}
                                        className="data-grid-cell whitespace-nowrap text-sm font-normal"
                                    >
                                        {col.isAction ? (
                                            <div className="flex gap-4">
                                                {onEdit && (
                                                    <button
                                                        onClick={() => onEdit(item)}
                                                        className="data-grid-action-edit p-1 rounded-full hover:bg-indigo-100/50"
                                                        title="Editar"
                                                    >
                                                        <Edit size={18} />
                                                    </button>
                                                )}
                                                {onDelete && (
                                                    <button
                                                        onClick={() => onDelete(item)}
                                                        className="data-grid-action-delete p-1 rounded-full hover:bg-red-100/50"
                                                        title="Excluir"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                )}
                                            </div>
                                        ) : col.render ? (
                                            col.render(item)
                                        ) : (
                                            item[col.key]
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <div className="sm:hidden flex flex-col gap-4">
                {isLoading ? (
                    <div className="text-center py-6">
                        <div className="flex justify-center items-center">
                            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    </div>
                ) : data.length === 0 ? (
                    <div className="text-center py-6 text-sm text-gray-500">Nenhum dado encontrado.</div>
                ) : (
                    data.map((item, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
                            {columns.map(col => (
                                <div key={col.key} className="flex justify-between py-1">
                                    <span className="font-semibold text-gray-600">{col.label}:</span>
                                    <span>
                                        {col.isAction ? (
                                            <div className="flex gap-2">
                                                {onEdit && <button onClick={() => onEdit(item)} className="data-grid-action-edit p-1 rounded-full hover:bg-indigo-100/50" title="Editar"><Edit size={16} /></button>}
                                                {onDelete && <button onClick={() => onDelete(item)} className="data-grid-action-delete p-1 rounded-full hover:bg-red-100/50" title="Excluir"><Trash2 size={16} /></button>}
                                            </div>
                                        ) : col.render ? col.render(item) : item[col.key]}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ))
                )}
            </div>

        </div>
    );
}