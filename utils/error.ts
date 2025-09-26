import { ErrorString } from '@/constants/errorConst';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import type { SerializedError } from '@reduxjs/toolkit/react';

export const composeErrorMessage = (
    error: FetchBaseQueryError | SerializedError
): string | undefined => {
    if ('status' in error) {
        const status = error.status;
        switch (true) {
            case +error.status >= 500:
                console.error(ErrorString.SERVER_ERROR, JSON.stringify(error.data));
                return `${ErrorString.SERVER_ERROR}: ${(error.data as { message: string })?.message
                    }`;
            case +error.status >= 400:
                console.error(ErrorString.CLIENT_ERROR, JSON.stringify(error.data));
                return `${ErrorString.CLIENT_ERROR}: ${(error.data as { message: string })?.message} `;
            case typeof status === 'string':
                console.error(error.status, JSON.stringify(error.data));
                return `${error.status} ${error.error} `;
        }
    } else {
        console.error(ErrorString.UNEXPECTED_ERROR, error.message);
        return `${ErrorString.UNEXPECTED_ERROR}: ${error.message} `;
    }
};
