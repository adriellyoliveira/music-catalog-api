export function validateArtist(data) {
    const errors = [];

    if (!data.name || typeof data.name !== 'string') {
        errors.push('Name is required and must be a string');
    }

    if (data.country !== undefined && data.country !== null && typeof data.country !== 'string') {
        errors.push('Country must be a string');
    }

    if (data.debutYear !== undefined && data.debutYear !== null) {
        if (!Number.isInteger(data.debutYear) || data.debutYear <= 0) {
            errors.push('Debut year must be a positive integer');
        }
    }

    return errors;
}