import { Formik } from "formik";
import useApiRequest from "../services/useApiRequest";
import LoginForm, { loginSchema } from "../components/LoginForm";
import AuthLayout from "../components/AuthLayout";

const Login = () => {
  const { login } = useApiRequest();

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Melde dich an, um deinen Lagerbestand zu verwalten."
      footerText="Noch kein Konto?"
      footerLink="Jetzt registrieren"
      footerTo="/register"
    >
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={(values, actions) => {
          login(values);
          actions.resetForm();
          actions.setSubmitting(false);
        }}
      >
        {(formikProps) => <LoginForm {...formikProps} />}
      </Formik>
    </AuthLayout>
  );
};

export default Login;
