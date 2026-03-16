import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { LottieEditor } from "@/features/lottie-editor";

export default function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{
            background: "linear-gradient(135deg, #7c4dff, #00e5ff)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Giftbox Editor
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Завантажте Lottie JSON файл, редагуйте зображення та завантажте результат
        </Typography>
      </Box>
      <LottieEditor />
    </Container>
  );
}
