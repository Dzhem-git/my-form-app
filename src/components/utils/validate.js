export const validate = (value, validators) => {
	let validationError = null;

	if (!validators || validators.length === 0) {
		return null;
	}

	validators.some((validator) => {
		validationError = validator(value);

		return validationError;
	});

	return validationError;
};
