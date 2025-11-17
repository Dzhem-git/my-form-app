import { useState, useEffect } from 'react';
import { validate } from '../utils';
import styles from './field.module.css';

export const Field = ({
	setValue,
	setIsValid,
	value,
	name,
	validators,
	dependencies = [],
	...props
}) => {
	const [error, setError] = useState(null);
	const [hasBlurred, setHasBlurred] = useState(false);

	useEffect(() => {
		if (hasBlurred) {
			const currentError = validate(value, validators);
			const isValid = currentError === null;

			setError(currentError);
			setIsValid(isValid);
		}
	}, [value, hasBlurred, validators, setIsValid]);

	const onChange = ({ target }) => {
		setValue(target.value);

		if (error && hasBlurred) {
			setError(null);
		}
	};

	const onBlur = () => {
		setHasBlurred(true);
	};

	return (
		<div className={styles.field}>
			<input
				name={name}
				value={value}
				onChange={onChange}
				onBlur={onBlur}
				{...props}
			></input>
			{error && <span className={styles.errorLabel}>{error}</span>}
		</div>
	);
};
