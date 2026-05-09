import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import img1 from '../assets/image2.jpg';
import img2 from '../assets/image2.jpg';
import img3 from '../assets/keyboard-coffee-desk-monitor-thumbnail.jpg';
import img4 from '../assets/people-1492052_640.jpg';
import img5 from '../assets/photo.jpg';
import img6 from '../assets/sea-night-stars-milky-way-wallpaper-preview.jpg';
import img7 from '../assets/technology-computer-creative-design.jpg';

const images = [img1, img2, img3, img4, img5, img6, img7];

const allCards = [
    { id: 1, title: 'test', description: 'content test', category: 'test', color: '#1565c0' },
    { id: 2, title: 'test', description: 'content test', category: 'test', color: '#00838f' },
    { id: 3, title: 'test', description: 'content test', category: 'test', color: '#6a1b9a' },
    { id: 4, title: 'test', description: 'content test', category: 'test', color: '#2e7d32' },
    { id: 5, title: 'test', description: 'content test', category: 'test', color: '#e65100' },
    { id: 6, title: 'test', description: 'content test', category: 'test', color: '#1976d2' },
    { id: 7, title: 'test', description: 'content test', category: 'test', color: '#c62828' },
    { id: 8, title: 'test', description: 'content test', category: 'test', color: '#00695c' },
    { id: 9, title: 'test', description: 'content test', category: 'test', color: '#ad1457' },
    { id: 10, title: 'test', description: 'content test', category: 'test', color: '#283593' },
    { id: 11, title: 'test', description: 'content test', category: 'test', color: '#4527a0' },
    { id: 12, title: 'test', description: 'content test', category: 'test', color: '#37474f' },
].map((card, index) => ({ ...card, image: images[index % images.length] }));

const CARDS_PER_PAGE = 6;

function CardsSection() {
    const [page] = React.useState(1);

    const startIndex = (page - 1) * CARDS_PER_PAGE;
    const currentCards = allCards.slice(startIndex, startIndex + CARDS_PER_PAGE);


    return (
        <Box sx={{ py: 8, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Chip
                        label="Our Collection"
                        color="primary"
                        sx={{ mb: 2, fontWeight: 600 }}
                    />
                    <Typography
                        variant="h3"
                        component="h2"
                        sx={{
                            fontWeight: 800,
                            mb: 2,
                            fontSize: { xs: '2rem', md: '2.5rem' },
                        }}
                    >
                        Lorem, ipsum.
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: 'text.secondary', maxWidth: 500, mx: 'auto', fontSize: '1.1rem' }}
                    >
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Est amet eos quibusdam a! Deserunt, blanditiis!
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {currentCards.map((card) => (
                        <Grid key={card.id} size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: 3,
                                    overflow: 'hidden',
                                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                    '&:hover': {
                                        transform: 'translateY(-6px)',
                                        boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
                                    },
                                }}
                                elevation={2}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={card.image}
                                    alt={card.title}
                                    sx={{ objectFit: 'cover' }}
                                />
                                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                                    <Chip
                                        label={card.category}
                                        size="small"
                                        sx={{
                                            mb: 1.5,
                                            bgcolor: card.color,
                                            color: 'white',
                                            fontWeight: 600,
                                            fontSize: '0.7rem',
                                        }}
                                    />
                                    <Typography
                                        variant="h6"
                                        component="h3"
                                        sx={{ fontWeight: 700, mb: 1 }}
                                    >
                                        {card.title}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{ color: 'text.secondary', lineHeight: 1.6 }}
                                    >
                                        {card.description}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ px: 3, pb: 3 }}>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        sx={{
                                            borderRadius: 2,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            bgcolor: card.color,
                                            '&:hover': { bgcolor: card.color, opacity: 0.85 },
                                        }}
                                    >
                                        Read More
                                    </Button>
                                    <Button
                                        size="small"
                                        variant="text"
                                        sx={{
                                            borderRadius: 2,
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            color: card.color,
                                        }}
                                    >
                                        Save
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Pagination */}
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        mt: 6,
                        gap: 2,
                    }}
                >


                </Box>
            </Container>
        </Box>
    );
}

export default CardsSection;
