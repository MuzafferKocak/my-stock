import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { Form } from "formik";
import { object, string } from "yup";
import PasswordField from "./PasswordField";

export const registerSchema = object({
  username: string()
    .max(20, "Benutzername muss weniger als 10 Zeichen lang sein.")
    .required("Benutzername ist erforderlich"),
  firstName: string()
    .max(20, "Name muss weniger als 20 Zeichen lang sein.")
    .required("Name ist erforderlich"),
  lastName: string()
    .max(20, "Nachname muss weniger als 20 Zeichen lang sein.")
    .required("Nachname ist erforderlich"),
  email: string("geben Sie ein Gültiges E-mail").required(
    "E-mail ist erforderlich"
  ),
  password: string()
    .required("Passwort ist erforderlich")
    .min(8, "Passwort muss min. 8 zeichen lang sein")
    .max(16, "Paswort muss max. 16 zeichen lang sein")
    .matches(/\d+/, "Passwort muss ein Zahl haben")
    .matches(/[a-z]/, "Passwort muss ein klein buchstaben haben")
    .matches(/[A-Z]/, "Passwort muss ein gross buchstaben haben")
    .matches(/[@$!%*?&]/, "Passwort muss ein Sonderzeichen(@$!%*?&) haben"),
});

const RegisterForm = ({
  values,
  handleChange,
  handleBlur,
  errors,
  touched,
  isSubmitting,
}) => {
  //* Gemeinsame Props fuer jedes Feld:
  const field = (name) => ({
    name,
    id: name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] && Boolean(errors[name]),
    helperText: touched[name] && errors[name],
  });

  return (
    <Form noValidate>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField label="User Name" autoComplete="username" {...field("username")} />
        <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
          <TextField label="First Name" autoComplete="given-name" {...field("firstName")} />
          <TextField label="Last Name" autoComplete="family-name" {...field("lastName")} />
        </Box>
        <TextField label="Email" type="email" autoComplete="email" {...field("email")} />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          {...field("password")}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={isSubmitting}
          sx={{ mt: 1, minHeight: 48 }}
        >
          Create account
        </Button>
      </Box>
    </Form>
  );
};

export default RegisterForm;
