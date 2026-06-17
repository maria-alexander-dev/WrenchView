import { FEATURE_HIGHLIGHTS } from './constants/highlights';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';

function Highlights() {
  const brandCyan = '#00f2fe';
  const surfaceBg = '#1E1E1E';
  const structuralBorder = '#2A2A2A';

  const highlights = FEATURE_HIGHLIGHTS.map((highlight, index) => {
    const IconComponent = highlight.icon; 
    return (
      <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
        <Card 
          elevation={0}
          sx={{ 
            backgroundColor: surfaceBg, 
            border: `1px solid ${structuralBorder}`, 
            height: '100%',
            borderRadius: '12px',
            transition: 'all 0.3s ease-in-out',
            '&:hover': {
              transform: 'translateY(-4px)',
              borderColor: 'rgba(0, 242, 254, 0.4)',
              boxShadow: '0 12px 30px rgba(0, 242, 254, 0.04)'
            }
          }}
        >
          <CardContent 
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              textAlign: 'center', 
              p: 4 
            }}
          >
            <IconComponent sx={{ color: brandCyan, fontSize: 54, mb: 3 }} />
            <Typography 
              variant='h6' 
              component='h3'
              sx={{ 
                color: '#FFFFFF',
                fontWeight: 700, 
                mb: 1.5,
                letterSpacing: '-0.01em'
              }}
            >
              {highlight.title}
            </Typography>
            <Typography 
              variant='body2' 
              sx={{ 
                color: '#A0A0A0',
                lineHeight: 1.6
              }}
            >
              {highlight.body}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    );
  });

  return (
    <Box 
      id="features"
      sx={{ 
        width: '100%',
        py: { xs: 10, md: 14 },
        borderBottom: `1px solid ${structuralBorder}`
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 8, textAlign: 'center' }}>
          <Typography 
            variant='h3' 
            component='h2'
            sx={{ 
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: { xs: '2rem', md: '3.2rem' },
              letterSpacing: '-0.02em',
              mb: 2
            }}
          >
            The Anatomy of Standardized Intelligence
          </Typography>
          <Typography 
            variant='h6' 
            sx={{ 
              color: '#A0A0A0', 
              fontWeight: 400, 
              maxWidth: '640px', 
              mx: 'auto',
              fontSize: '1.1rem',
              lineHeight: 1.5
            }}
          >
            Engineered to transform raw multi-point video inspections into precise enterprise communication.
          </Typography>
        </Box>
        
        <Grid container spacing={3} alignItems="stretch">
          {highlights}
        </Grid>
      </Container>
    </Box>      
  );
}

export default Highlights;