export const passwordSymbolValidator = (value) => {
	const symbolRegex = /[!@#$%^&*(),.?":{}|<>]/.test(value);
	return symbolRegex ? null : 'Пароль должен состоять из букв цифр и символов';
};
