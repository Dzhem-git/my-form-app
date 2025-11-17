import styles from './app.module.css';
import { Field } from './components';
import {
	emailValidator,
	passwordMinValidator,
	passwordSymbolValidator,
} from './validators';
import { useState, useRef, useEffect } from 'react';

export const App = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [passcheck, setPasscheck] = useState('');

	const [isEmailValid, setIsEmailValid] = useState(false);
	const [isPasswordValid, setIsPasswordValid] = useState(false);
	const [isPasscheckValid, setIsPasscheckValid] = useState(false);

	const isFormValid = isEmailValid && isPasscheckValid && isPasswordValid;

	const submitButtonRef = useRef(null);

	useEffect(() => {
		if (isFormValid && submitButtonRef.current) {
			submitButtonRef.current.focus();
		}
	}, [isFormValid]);

	const onSubmit = (event) => {
		event.preventDefault();
		console.log({ email, password });
	};

	return (
		<div className={styles.app}>
			<form onSubmit={onSubmit}>
				<Field
					type="email"
					name="email"
					placeholder="Почта..."
					value={email}
					setValue={setEmail}
					setIsValid={setIsEmailValid}
					validators={[emailValidator]}
				></Field>
				<Field
					type="password"
					name="password"
					placeholder="Пароль..."
					value={password}
					setValue={setPassword}
					setIsValid={setIsPasswordValid}
					validators={[passwordMinValidator, passwordSymbolValidator]}
				></Field>
				<Field
					type="password"
					name="passcheck"
					placeholder="Повтор пароля..."
					value={passcheck}
					setIsValid={setIsPasscheckValid}
					setValue={setPasscheck}
					validators={[
						(value) => (value === password ? null : 'Пароли не совпадают'),
					]}
					dependencies={['password']}
				></Field>
				<button
					type="submit"
					className={styles.submitButton}
					disabled={!isFormValid}
					ref={submitButtonRef}
				>
					Зарегистрироваться
				</button>
			</form>
		</div>
	);
};
