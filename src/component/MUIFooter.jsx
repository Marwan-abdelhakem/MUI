import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';

export default function MUIFooter() {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            component="footer"
            sx={{
                bgcolor: isDark ? '#0d1b2a' : '#1976d2',
                color: 'white',
                width: '100%',
                py: 4,
                mt: 'auto',
                transition: 'background-color 0.4s ease',
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Typography variant="body1" sx={{ opacity: 0.85 }}>
                        © 2025 Landing Page. All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
