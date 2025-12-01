// Simple payment card icon components
export const PaymentIcons = {
    Visa: () => (
        <div className="h-12 w-full bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
            <span className="text-white font-bold text-lg tracking-wider">VISA</span>
        </div>
    ),
    Mastercard: () => (
        <div className="h-12 w-full bg-white rounded flex items-center justify-center gap-1">
            <div className="w-6 h-6 rounded-full bg-red-500 opacity-90" />
            <div className="w-6 h-6 rounded-full bg-orange-500 opacity-90 -ml-3" />
        </div>
    ),
    Amex: () => (
        <div className="h-12 w-full bg-gradient-to-r from-blue-500 to-blue-700 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">AMERICAN EXPRESS</span>
        </div>
    ),
    Discover: () => (
        <div className="h-12 w-full bg-gradient-to-r from-orange-500 to-orange-600 rounded flex items-center justify-center">
            <span className="text-white font-bold text-lg">DISCOVER</span>
        </div>
    ),
    Blik: () => (
        <div className="h-12 w-full bg-white border-2 border-red-500 rounded flex items-center justify-center">
            <span className="text-red-600 font-bold text-xl">BLIK</span>
        </div>
    ),
    CarteBancaire: () => (
        <div className="h-12 w-full bg-gradient-to-r from-blue-700 to-blue-900 rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">CB</span>
        </div>
    ),
}
