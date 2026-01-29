import React from 'react';

const ActiveManifestTable = ({ data, columns }) => {
    return (
        <div className="w-full overflow-x-auto border border-theme-border bg-theme-surface/50 backdrop-blur-sm">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-theme-border bg-theme-bg-alt">
                        {columns.map((col, index) => (
                            <th key={index} className="p-4 text-xs font-mono font-bold text-industrial-steel uppercase tracking-wider">
                                // {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="font-mono text-sm text-theme-text-primary">
                    {data.map((row, rowIndex) => (
                        <tr
                            key={rowIndex}
                            className="border-b border-theme-border/50 hover:bg-gradient-to-r hover:from-white/5 hover:to-transparent transition-all duration-200 cursor-default group"
                        >
                            {columns.map((col, colIndex) => (
                                <td key={colIndex} className="p-4 group-hover:text-industrial-safety transition-colors">
                                    {col.render ? col.render(row) : row[col.accessor]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ActiveManifestTable;
