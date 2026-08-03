import { clsx, type ClassValue } from 'clsx';

/** 组件内部拼 class 的统一入口，允许传入条件对象与外部覆盖用的 class。 */
export function cn(...inputs: ClassValue[]): string {
	return clsx(inputs);
}
