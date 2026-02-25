import { format, parseISO, isToday, isYesterday, startOfMonth, endOfMonth } from 'date-fns';
import { id } from 'date-fns/locale';

export const formatDate = (date: string | Date, formatStr: string = 'dd MMMM yyyy'): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, formatStr, { locale: id });
};

export const formatDateShort = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'dd MMM', { locale: id });
};

export const getRelativeDate = (date: string | Date): string => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isToday(dateObj)) {
        return 'Hari ini';
    }
    if (isYesterday(dateObj)) {
        return 'Kemarin';
    }
    return formatDate(dateObj, 'dd MMMM yyyy');
};

export const getMonthRange = (date: Date = new Date()) => {
    return {
        start: startOfMonth(date),
        end: endOfMonth(date),
    };
};

export const formatDateForAPI = (date: Date): string => {
    return format(date, 'yyyy-MM-dd');
};
