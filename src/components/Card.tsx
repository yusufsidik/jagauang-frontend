import { cn } from "../utils/cn"
import { formatDate } from '../utils/date'
import { formatCurrency } from '../utils/currency'

interface CardProps {
    className?: string;
    date: string;
    category: {
        name: string;
        type: 'pemasukan' | 'pengeluaran';
    };
    price: number;
    information?: string;
}

export const Card = ({
    className = '',
    date = new Date().toLocaleDateString(),
    category = { name: "", type: "pemasukan" },
    price = 25000,
    information = "",
    ...props
}: CardProps) => {
    return (
        <a href="#" className={cn("block border-2 border-black bg-white p-4 shadow-[4px_4px_0_0] hover:bg-yellow-100 focus:ring-2 focus:ring-yellow-300 focus:outline-0 sm:p-6 w-full rounded-md", className)} {...props}>
            <span className="inline-flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="size-4">
                    <path fillRule="evenodd" d="M4 1.75a.75.75 0 0 1 1.5 0V3h5V1.75a.75.75 0 0 1 1.5 0V3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2V1.75ZM4.5 6a1 1 0 0 0-1 1v4.5a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-7Z" clipRule="evenodd"></path>
                </svg>

                <time dateTime="2025-04-01" className="text-xs/none font-semibold uppercase">
                    {formatDate(date)}
                </time>
            </span>
            <div className='flex justify-between'>
                <div className='flex gap-2 items-center'>
                    <h4 className="text-lg font-semibold" style={{ color: category.type === 'pemasukan' ? 'green' : 'red' }}>
                        {category.name}
                    </h4>
                    <p className="line-clamp-2 text-pretty">
                        {information}
                    </p>
                </div>
                <p className="line-clamp-2 text-pretty font-semibold" style={{ color: category.type === 'pemasukan' ? 'green' : 'red' }}>
                    {formatCurrency(price)}
                </p>
            </div>

        </a>
    )
}