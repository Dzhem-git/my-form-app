export const passwordMinValidator = (value) => {
	const error = value.length >= 8 ? null : 'Пароль должен быть не менее 8 символов';
	return null;
};
