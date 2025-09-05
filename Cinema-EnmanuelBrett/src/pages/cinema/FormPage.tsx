import { useState, useEffect } from 'react';

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  birthDate: string;
  terms: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phone?: string;
  birthDate?: string;
  terms?: string;
}

const FormPage = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    birthDate: '',
    terms: false
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Validaciones en tiempo real
  const validateField = (name: string, value: string | boolean): string | undefined => {
    switch (name) {
      case 'name':
        if (!value || (typeof value === 'string' && value.trim().length < 2)) {
          return 'El nombre debe tener al menos 2 caracteres';
        }
        if (typeof value === 'string' && value.trim().length > 50) {
          return 'El nombre no puede exceder 50 caracteres';
        }
        break;

      case 'email':
        if (!value) {
          return 'El email es requerido';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof value === 'string' && !emailRegex.test(value)) {
          return 'Ingresa un email válido';
        }
        break;

      case 'password':
        if (!value) {
          return 'La contraseña es requerida';
        }
        if (typeof value === 'string' && value.length < 8) {
          return 'La contraseña debe tener al menos 8 caracteres';
        }
        if (typeof value === 'string' && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value)) {
          return 'Debe contener al menos una mayúscula, una minúscula y un número';
        }
        break;

      case 'confirmPassword':
        if (!value) {
          return 'Confirma tu contraseña';
        }
        if (value !== formData.password) {
          return 'Las contraseñas no coinciden';
        }
        break;

      case 'phone':
        if (!value) {
          return 'El teléfono es requerido';
        }
        const phoneRegex = /^[+]?[0-9]{10,15}$/;
        if (typeof value === 'string' && !phoneRegex.test(value.replace(/\s/g, ''))) {
          return 'Ingresa un número de teléfono válido';
        }
        break;

      case 'birthDate':
        if (!value) {
          return 'La fecha de nacimiento es requerida';
        }
        const today = new Date();
        const birthDate = new Date(value as string);
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 13) {
          return 'Debes tener al menos 13 años';
        }
        if (age > 120) {
          return 'Ingresa una fecha válida';
        }
        break;

      case 'terms':
        if (!value) {
          return 'Debes aceptar los términos y condiciones';
        }
        break;

      default:
        return undefined;
    }
    return undefined;
  };

  // Actualizar errores cuando cambian los datos del formulario
  useEffect(() => {
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach(key => {
      if (touched[key]) {
        const error = validateField(key, formData[key as keyof FormData]);
        if (error) {
          newErrors[key as keyof FormErrors] = error;
        }
      }
    });
    setErrors(newErrors);
  }, [formData, touched]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);

    // Marcar todos los campos como tocados
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    // Validar todos los campos
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key as keyof FormData]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);

    // Si no hay errores, simular envío
    if (Object.keys(newErrors).length === 0) {
      // Simular delay de envío
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitSuccess(true);
      // Resetear formulario
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        birthDate: '',
        terms: false
      });
      setTouched({});
    }

    setIsSubmitting(false);
  };

  const getInputClass = (fieldName: string) => {
    const baseClass = "input input-bordered w-full";
    if (errors[fieldName as keyof FormErrors]) {
      return `${baseClass} input-error`;
    }
    if (touched[fieldName] && !errors[fieldName as keyof FormErrors]) {
      return `${baseClass} input-success`;
    }
    return baseClass;
  };

  return (
    <div className="flex">
      <div className="flex-1">
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-2">Formulario de Práctica</h1>
          <p className="mb-8">Demuestra el funcionamiento de formularios en React con validaciones en tiempo real</p>
        </div>

        <div className="px-8 pb-8">
          <div className="max-w-2xl mx-auto">
            {submitSuccess && (
              <div className="alert alert-success mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>¡Formulario enviado exitosamente!</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Nombre completo *</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('name')}
                  placeholder="Ingresa tu nombre completo"
                />
                {errors.name && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.name}</span>
                  </label>
                )}
              </div>

              {/* Email */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Correo electrónico *</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('email')}
                  placeholder="ejemplo@correo.com"
                />
                {errors.email && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.email}</span>
                  </label>
                )}
              </div>

              {/* Contraseña */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Contraseña *</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('password')}
                  placeholder="Mínimo 8 caracteres"
                />
                {errors.password && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.password}</span>
                  </label>
                )}
              </div>

              {/* Confirmar contraseña */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Confirmar contraseña *</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('confirmPassword')}
                  placeholder="Repite tu contraseña"
                />
                {errors.confirmPassword && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.confirmPassword}</span>
                  </label>
                )}
              </div>

              {/* Teléfono */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Teléfono *</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('phone')}
                  placeholder="+1234567890"
                />
                {errors.phone && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.phone}</span>
                  </label>
                )}
              </div>

              {/* Fecha de nacimiento */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Fecha de nacimiento *</span>
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={getInputClass('birthDate')}
                />
                {errors.birthDate && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.birthDate}</span>
                  </label>
                )}
              </div>

              {/* Términos y condiciones */}
              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-3">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className={`checkbox ${errors.terms ? 'checkbox-error' : ''}`}
                  />
                  <span className="label-text">Acepto los términos y condiciones *</span>
                </label>
                {errors.terms && (
                  <label className="label">
                    <span className="label-text-alt text-error">{errors.terms}</span>
                  </label>
                )}
              </div>

              {/* Botón de envío */}
              <div className="form-control mt-8">
                <button
                  type="submit"
                  disabled={isSubmitting || Object.keys(errors).length > 0}
                  className={`btn btn-primary w-full ${
                    isSubmitting ? 'loading' : ''
                  }`}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Formulario'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormPage;