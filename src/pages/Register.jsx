import useApiRequest from "../services/useApiRequest";
import { Formik } from "formik";
import RegisterForm, { registerSchema } from "../components/RegisterForm";
import AuthLayout from "../components/AuthLayout";

const Register = () => {
  const { register } = useApiRequest();

  return (
    <AuthLayout
      title="Create account"
      subtitle="Lege ein Konto an und starte mit deinem Lager."
      footerText="Schon ein Konto?"
      footerLink="Zum Login"
      footerTo="/"
    >
      <Formik
        initialValues={{
          username: "",
          firstName: "",
          lastName: "",
          email: "",
          password: "",
        }}
        validationSchema={registerSchema}
        onSubmit={(values, actions) => {
          register(values);
          actions.resetForm();
          actions.setSubmitting();
        }}
      >
        {(formikProps) => <RegisterForm {...formikProps} />}
      </Formik>
    </AuthLayout>
  );
};

export default Register;
