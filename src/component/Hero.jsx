import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';
import photo from "../assets/photo.jpg";

function Hero() {
    const theme = useTheme();
    const isDark = theme.palette.mode === 'dark';

    return (
        <Box
            sx={{
                background: isDark
                    ? 'linear-gradient(135deg, #0d1b2a 0%, #1a0a2e 100%)'
                    : 'linear-gradient(135deg, #e3f2fd 0%, #fce4ec 100%)',
                py: { xs: 6, md: 10 },
                minHeight: '85vh',
                display: 'flex',
                alignItems: 'center',
                transition: 'background 0.4s ease',
            }}
        >
            <Container maxWidth="lg">
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: 'center',
                        gap: { xs: 4, md: 8 },
                    }}
                >
                    {/* Image */}
                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            justifyContent: 'center',
                            order: { xs: 1, md: 0 },
                        }}
                    >
                        <Box
                            component="img"
                            src={photo}
                            alt="Hero"
                            sx={{
                                width: '100%',
                                maxWidth: 480,
                                borderRadius: 4,
                                boxShadow: isDark
                                    ? '0 20px 60px rgba(0,0,0,0.6)'
                                    : '0 20px 60px rgba(0,0,0,0.15)',
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease, box-shadow 0.4s ease',
                                '&:hover': {
                                    transform: 'scale(1.02)',
                                },
                            }}
                        />
                    </Box>

                    {/* Text */}
                    <Box
                        sx={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 3,
                            order: { xs: 0, md: 1 },
                        }}
                    >
                        <Typography
                            variant="h2"
                            component="h1"
                            sx={{
                                fontWeight: 800,
                                lineHeight: 1.2,
                                fontSize: { xs: '2.2rem', md: '3rem' },
                                background: isDark
                                    ? 'linear-gradient(135deg, #90caf9, #ce93d8)'
                                    : 'linear-gradient(135deg, #1565c0)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                transition: 'background 0.4s ease',
                            }}
                        >
                            Lorem ipsum dolor sit amet.
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{
                                color: 'text.secondary',
                                fontWeight: 400,
                                lineHeight: 1.7,
                            }}
                        >
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet, voluptates!
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 1 }}>
                            <Button
                                variant="contained"
                                size="large"
                                sx={{
                                    borderRadius: 3,
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                    boxShadow: isDark
                                        ? '0 8px 24px rgba(144,202,249,0.25)'
                                        : '0 8px 24px rgba(25,118,210,0.35)',
                                }}
                            >
                                Get Started
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                sx={{
                                    borderRadius: 3,
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: 700,
                                    textTransform: 'none',
                                    fontSize: '1rem',
                                }}
                            >
                                Learn More
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

export default Hero;
