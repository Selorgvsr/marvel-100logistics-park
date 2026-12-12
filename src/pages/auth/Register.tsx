import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Loader } from '@/components/common/Loader';
import { useAuth } from '@/hooks/useAuth';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { FieldErrors, RegisterFormValues } from '@/types';
import { MIN_PASSWORD_LENGTH, ROUTES } from '@/utils/constants';
import { hasErrors, validateRegister } from '@/utils/validators';

const INITIAL_VALUES: RegisterFormValues = { name: '', email: '', password: '', confirmPassword: '' };

export default function Register() {
  useDocumentTitle('Create account');
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors<RegisterFormValues>>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated && !submitting) return <Navigate to={ROUTES.dashboard} replace />;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateRegister(values);
    setErrors(nextErrors);
    setFormError('');
    if (hasErrors(nextErrors)) return;

    setSubmitting(true);
    try {
      const { name, email, password } = values;
      await register({ name, email, password });
      navigate(ROUTES.dashboard, { replace: true });
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Registration failed. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <section className="auth">
      <div className="auth__card">
        <h1 className="auth__title">Create account</h1>
        <p className="auth__text">Track warehousing investments, site visits and lease enquiries in one place.</p>

        <form className="auth__form" onSubmit={handleSubmit} noValidate>
          {formError && (
            <p className="auth__alert" role="alert">
              {formError}
            </p>
          )}
          <Input
            label="Full name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            hint={`At least ${MIN_PASSWORD_LENGTH} characters.`}
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            required
          />
          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            required
          />
          <Button type="submit" variant="primary" block disabled={submitting}>
            {submitting ? <Loader inline label="Creating account…" /> : 'Create account'}
          </Button>
        </form>

        <p className="auth__switch">
          Already registered? <Link to={ROUTES.login}>Sign in</Link>
        </p>
      </div>
    </section>
  );
}
