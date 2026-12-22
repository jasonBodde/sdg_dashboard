import { ArrowUp, ArrowDown } from "lucide-React"

interface KpiProps {
    title: string;
    value: number | string;
    previousValue: number | string;
}

export const Kpi = ({ title, value, previousValue }: KpiProps) => {
    const numValue = typeof value === 'number' ? value : parseFloat(String(value))
    const numPrev = typeof previousValue === 'number' ? previousValue : parseFloat(String(previousValue))
    const validCompare = isFinite(numValue) && isFinite(numPrev)
    const isPositive = validCompare ? numValue >= numPrev : true
    const colour = isPositive ? "text-green-500" : "text-red-500"
    const Icon = isPositive ? ArrowUp : ArrowDown;

    return (
        <div className={`bg-white dark:bg-gray-800 rounded-lg shadow p-6 border-gray-200 dark:border-gray-700`}>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                {title}
            </p>
            <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {value}
                </p>
                <span className={`text-sm font-medium flex items-center gap-1 ${colour} `}>
                    <Icon />
                </span>
            </div>
        </div>
    )
}