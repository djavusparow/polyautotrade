import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Polyautotrade-specific utilities
export function formatUSDC(amount: number, decimals = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount)
}

export function formatPercentage(pct: number, decimals = 1): string {
  return `${pct.toFixed(decimals)}%`
}

export function shortAddress(addr: string, len = 6): string {
  return `${addr.slice(0, len)}...${addr.slice(-4)}`
}

export async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}
