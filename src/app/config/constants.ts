// API Response Status
export const STATUS = {
    SUCCESS: 'success',
    ERROR: 'error',
    FAIL: 'fail',
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    UNPROCESSABLE_ENTITY: 422,
    INTERNAL_SERVER_ERROR: 500,
} as const;

// User Roles
export const USER_ROLES = {
    SUPER_ADMIN: 'SUPER_ADMIN', // Platform admin (manages all hotels)
    HOTEL_ADMIN: 'HOTEL_ADMIN', // Hotel owner/manager
    MANAGER: 'MANAGER', // Department manager
    RECEPTIONIST: 'RECEPTIONIST', // Front desk staff
    STAFF: 'STAFF', // General staff
} as const;

// Booking Status
export const BOOKING_STATUS = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    CHECKED_IN: 'CHECKED_IN',
    CHECKED_OUT: 'CHECKED_OUT',
    CANCELLED: 'CANCELLED',
    NO_SHOW: 'NO_SHOW',
} as const;

// Room Status
export const ROOM_STATUS = {
    AVAILABLE: 'AVAILABLE',
    OCCUPIED: 'OCCUPIED',
    MAINTENANCE: 'MAINTENANCE',
    CLEANING: 'CLEANING',
    OUT_OF_ORDER: 'OUT_OF_ORDER',
} as const;

// Payment Status
export const PAYMENT_STATUS = {
    PENDING: 'PENDING',
    PARTIAL: 'PARTIAL',
    PAID: 'PAID',
    REFUNDED: 'REFUNDED',
    FAILED: 'FAILED',
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
    CASH: 'CASH',
    CARD: 'CARD',
    UPI: 'UPI',
    NET_BANKING: 'NET_BANKING',
    WALLET: 'WALLET',
} as const;

// Date Formats
export const DATE_FORMATS = {
    DATE: 'YYYY-MM-DD',
    DATETIME: 'YYYY-MM-DD HH:mm:ss',
    TIME: 'HH:mm:ss',
    DISPLAY_DATE: 'DD MMM YYYY',
    DISPLAY_DATETIME: 'DD MMM YYYY, HH:mm',
} as const;

// Pagination
export const PAGINATION = {
    DEFAULT_PAGE: 1,
    DEFAULT_LIMIT: 10,
    MAX_LIMIT: 100,
} as const;

// File Upload
export const FILE_UPLOAD = {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
    ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.pdf'],
} as const;
