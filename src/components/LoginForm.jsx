import { object, string } from "yup";
import { Form } from "formik";
import Box from "@mui/material/Box";
import { Button, TextField } from "@mui/material";
import PasswordField from "./PasswordField";

export const loginSchema = object({
  email: string()
    .email("geben Sie ein Gültiges E-mail")
    .required("E-mail ist erforderlich"),
  password: string()
    .required("Passwort ist erforderlich")
    .min(8, "Passwort muss min. 8 zeichen lang sein")
    .max(16, "Paswort muss max. 16 zeichen lang sein")
    .matches(/\d+/, "Passwort muss ein Zahl haben")
    .matches(/[a-z]+/, "Passwort muss ein klein buchstaben haben")
    .matches(/[A-Z]+/, "Passwort muss ein gross buchstaben haben")
    .matches(/[@$!%*?&]+/, "Passwort muss ein Sonderzeichen(@$!%*?&) haben"),
});

const LoginForm = ({
  values,
  handleChange,
  handleBlur,
  touched,
  errors,
  isSubmitting,
}) => {
  return (
    <Form noValidate>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          label="Email"
          name="email"
          id="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email && Boolean(errors.email)}
          helperText={touched.email && errors.email}
        />
        <PasswordField
          label="Password"
          name="password"
          id="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.password && Boolean(errors.password)}
          helperText={touched.password && errors.password}
        />
        <Button
          variant="contained"
          type="submit"
          size="large"
          fullWidth
          disabled={isSubmitting}
          sx={{ mt: 1, minHeight: 48 }}
        >
          Sign in
        </Button>
      </Box>
    </Form>
  );
};

export default LoginForm;
