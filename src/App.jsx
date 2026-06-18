import heroImg from './assets/WrenchView_Hero_R.png';
import logo from './assets/WrenchView_Logo_Full.png';
import customerProblemImg from './assets/problem_commuincation_angrycustomer.jpg';
import customerSolutionImg from './assets/solution_happycustomer.jpg';
import workflowImg from './assets/workflow.png';
import userFlowMech from './assets/proposedworkflow_user_mechanic_app.png'
import Highlights from './Highlights';
import Footer from './Footer';


import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import SouthIcon from '@mui/icons-material/South';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import GraphicEqIcon from '@mui/icons-material/GraphicEq';
import VideocamIcon from '@mui/icons-material/Videocam';
import HttpsIcon from '@mui/icons-material/Https';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

function App() {
  const brandCyan = '#00f2fe';
  const baseBg = '#121212';
  const surfaceBg = '#1E1E1E';
  const structuralBorder = '#2A2A2A';

  return (
    <Box sx={{ backgroundColor: baseBg, minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* HEADER NAVBAR */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: 'transparent' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ py: 2, display: 'flex', justifyContent: 'space-between' }}>
            <Box component='img' src={logo} sx={{ height: '80px', objectFit: 'contain' }} />
            <Box>
              <List sx={{ display: 'flex', gap: 1, textTransform: 'uppercase' }}>
                {['Product', 'Features', 'Analytics', 'Enterprise', 'Demo', 'Login'].map((item) => (
                  <ListItem key={item} sx={{ width: 'auto', px: 2 }}>
                    <Link 
                      href={`#${item.toLowerCase()}`}
                      underline='none' 
                      sx={{ 
                        color: '#A0A0A0', 
                        fontSize: '0.85rem', 
                        fontWeight: 600,
                        letterSpacing: '0.05em',
                        transition: 'color 0.2s',
                        '&:hover': { color: '#FFFFFF' }
                      }}
                    >
                      <Typography variant='body1'>{item}</Typography>
                    </Link>
                  </ListItem>
                ))}
              </List>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* HERO SECTION */}
      <Box sx={{ width: '100%', color: '#FFFFFF', pt: { xs: 6, md: 12 }, pb: { xs: 8, md: 14 } }}>
  <Container maxWidth="xl">
    <Grid container spacing={8} alignItems="center">
      
      {/* Shifted width to 6 columns and offset by 1 to create luxurious breathing room on the left */}
      <Grid size={{ xs: 12, md: 6 }} offset={{ md: 1 }} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography 
          variant="h2" 
          component="h1" 
          sx={{ 
            fontWeight: 900, 
            fontSize: { xs: '2.4rem', md: '3.8rem' }, 
            lineHeight: 1.1, 
            letterSpacing: '-0.03em',
            mb: 3
          }}
        >
          Standardize your bay.<br />Elevate your service drive.
        </Typography>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 500, 
            fontSize: { xs: '1.3rem', md: '1.8rem' }, 
            color: brandCyan, 
            mb: 3,
            letterSpacing: '-0.01em'
          }}
        >
          Enterprise Video Diagnostic Reports Powered by AI Voiceovers
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#A0A0A0', 
            lineHeight: 1.7, 
            fontSize: '1.05rem',
            maxWidth: '640px',
            mb: 5 
          }}
        >
          WrenchView standardizes the service bay communication for elite dealerships. Capture vehicle multi-point inspection on video, apply professional AI narration that mirrors your brand voice, and deliver a seamless, high-converting digital consulting experience directly to the customer.
        </Typography>
        <Typography variant='h6' sx={{my: 3, fontWeight: 'bold'}}>NOTE: This informative webpage is not optimized and buttons, links, etc. may not work. This project is currently in development. Mobile app and web page are actively being updated and this page is currently a proof of concept/portfolio piece showcasing what I'm currently working on.</Typography>
        <Box sx={{ maxWidth: '520px', width: '100%' }}>
          <Grid container spacing={2}>
            <Grid size={6}>
            <Button 
                component='a'
                href={userFlowMech}
                target='_blank'
                variant="contained" 
                sx={{ 
                  width: '100%', 
                  backgroundColor: brandCyan, 
                  color: '#000', 
                  fontWeight: 700,
                  py: 2,
                  borderRadius: '6px',
                  boxShadow: `0px 4px 14px rgba(0, 242, 254, 0.25)`,
                  textTransform: 'none',
                  transition: 'all 0.2s',
                  '&:hover': { backgroundColor: '#FFFFFF', transform: 'translateY(-1px)' }
                }}
              >
                Proposed User Flow (user: mechanic)
              </Button>
            </Grid>
            <Grid size={6}>
              <Button 
                variant="outlined" 
                sx={{ 
                  width: '100%', 
                  borderColor: '#404040', 
                  color: '#FFFFFF', 
                  fontWeight: 600,
                  py: 2,
                  borderRadius: '6px',
                  textTransform: 'none',
                  transition: 'all 0.2s',
                  '&:hover': { borderColor: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.05)' }
                }}
              >
                REQUEST A DEMO
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Grid>
      
      {/* Kept at 5 columns to complete the full 12-column row system layout layout (1 + 6 + 5 = 12) */}
      <Grid size={{ xs: 12, md: 5 }}>
        <Box 
          component='img' 
          src={heroImg} 
          sx={{ 
            width: '100%', 
            height: 'auto', 
            borderRadius: '12px',
           
          }} 
        />
      </Grid>
    </Grid>
  </Container>
</Box>

      {/* PROBLEM STATEMENT AND SOLUTION */}
      <Box sx={{ width: '90%', pb: 6, margin: '0 auto' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography 
              variant='h2' 
              sx={{ 
                color: '#FFFFFF', 
                fontWeight: 900, 
                fontSize: { xs: '2rem', md: '3.2rem' },
                letterSpacing: '-0.02em'
              }}
            >
              WRENCHVIEW: <Box component='span' sx={{ color: brandCyan }}>CLOSING</Box> THE COMMUNICATION GAP
            </Typography>
          </Box>

          <Grid container spacing={4} alignItems="stretch">
            {/* Challenge Card */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card 
                elevation={0}
                sx={{ 
                  border: `1px solid ${structuralBorder}`, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  height: '100%', 
                  backgroundColor: surfaceBg,
                  borderRadius: '12px'
                }}
              >
                <CardHeader 
                  title='The Challenge: Inconsistent Communication' 
                  titleTypographyProps={{ variant: 'subtitle1', sx: { fontWeight: 700, letterSpacing: '0.02em' } }}
                  sx={{ color: '#FFFFFF', p: 3, borderBottom: `1px solid ${structuralBorder}` }}
                />
                <CardContent sx={{ p: 4, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Grid container spacing={3} alignItems='center'>
                    <Grid size={{xs: 12, sm: 5}}>
                      <CardMedia
                        component="img"
                        sx={{ width: '100%', borderRadius: '6px', objectFit: 'cover', height: '140px' }}
                        image={customerProblemImg}
                        title="The Challenge: Inconsistent Communication"
                      />
                    </Grid>
                    <Grid size={{xs: 12, sm: 7}}>
                      <List sx={{ p: 0 }}>
                        {[
                          "Inconsistent messaging and varied technician skills.",
                          "Noisy service bays drowning out important diagnostics.",
                          "Confusing customer communication lowering CSI scores.",
                          "Unguided video capture producing an unpolished visual narrative that undermines customer trust."
                        ].map((text, idx) => (
                          <ListItem key={idx} disableGutters sx={{ alignItems: 'flex-start', pb: 1.5, pt: 0 }}>
                            <Box component="span" sx={{ color: '#E53935', mr: 1.5, mt: '2px', fontWeight: 'bold' }}>•</Box>
                            <Typography variant='body2' sx={{ color: '#D0D0D0', lineHeight: 1.5 }}>{text}</Typography>
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
              
            {/* Solution Card */}
            <Grid size={{xs: 12, md: 6}}>
              <Card 
                elevation={0}
                sx={{ 
                  border: `1px solid rgba(0, 242, 254, 0.3)`, 
                  display: 'flex', 
                  flexDirection: 'column', 
                  height: '100%', 
                  backgroundColor: surfaceBg,
                  borderRadius: '12px',
                  boxShadow: `0 0 30px rgba(0, 242, 254, 0.04)`
                }}
              >
                <CardHeader 
                  title='The Solution: Standardized Intelligence' 
                  titleTypographyProps={{ variant: 'subtitle1', sx: { fontWeight: 700, letterSpacing: '0.02em', color: '#000000' } }}
                  sx={{ backgroundColor: brandCyan, p: 3 }}
                />
                <CardContent sx={{ p: 4, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Grid container spacing={3} alignItems='center' sx={{ mb: 3 }}>
                    <Grid size={{xs: 12, sm: 5}}>
                      <CardMedia
                        component="img"
                        sx={{ width: '100%', borderRadius: '6px', objectFit: 'cover', height: '140px' }}
                        image={customerSolutionImg}
                        title="The Challenge: Inconsistent Communication"
                      />
                    </Grid>
                    <Grid size={{xs: 12, sm: 7}}>
                      <List sx={{ p: 0 }}>
                        {[
                          "AI-driven voiceovers replace shop noise with crystal-clear audio.",
                          "Consistently articulate descriptions reflecting OEM standards.",
                          "Standardized inspection flow for professional quality control.",
                          "Improved trust, higher approval rates, and protected brand integrity."
                        ].map((text, idx) => (
                          <ListItem key={idx} disableGutters sx={{ alignItems: 'flex-start', pb: 1.5, pt: 0 }}>
                            <Box component="span" sx={{ color: brandCyan, mr: 1.5, mt: '2px', fontWeight: 'bold' }}>•</Box>
                            <Typography variant='body2' sx={{ color: '#E0E0E0', lineHeight: 1.5 }}>{text}</Typography>
                          </ListItem>
                        ))}
                      </List>
                    </Grid>
                  </Grid>
                  <Button 
                    variant="contained" 
                    sx={{ 
                      width: '100%', 
                      backgroundColor: 'rgba(0, 242, 254, 0.08)', 
                      border: `1px solid ${brandCyan}`,
                      color: brandCyan, 
                      fontWeight: 700,
                      py: 1.5,
                      borderRadius: '6px',
                      textTransform: 'none',
                      transition: 'all 0.2s',
                      '&:hover': { backgroundColor: brandCyan, color: '#000000' }
                    }}
                  >
                    EXPERIENCE THE CLARITY
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* FEATURE HIGHLIGHTS SECTION */}
      <Highlights />     

      {/* WORKFLOW SECTION */}
      <Box sx={{ backgroundColor: surfaceBg, width: '100%', pt: 12 }}>
        <Container maxWidth="xl">
          <Typography 
            variant='h4' 
            align='center' 
            sx={{ 
              fontWeight: 800, 
              color: '#FFFFFF', 
              mb: 8, 
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              letterSpacing: '-0.02em',
              maxWidth: '850px',
              mx: 'auto'
            }}
          >
            Turning Multi-Point Inspections into High-Converting Customer Video Reports
          </Typography>
          
          <Grid container spacing={3} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box 
                component='img' 
                src={workflowImg} 
                sx={{ 
                  height: '100%', 
                  borderRadius: '8px'
                }} 
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
              <Paper elevation={0} sx={{ border: `1px solid ${structuralBorder}`, backgroundColor: baseBg, mb: 2, p: 3.5, borderRadius: '10px', width: {xs: '90%', md: '80%'} }}>
                <Typography variant='h5' sx={{ fontWeight: 800, color: brandCyan, fontSize: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase', mb: 1 }}>Capture</Typography>
                <Typography variant='body1' sx={{ color: '#A0A0A0', lineHeight: 1.6 }}>The technician documents the vehicle health on the bay floor, noting specific components that require attention.</Typography>
              </Paper>
              
              <SouthIcon sx={{ color: '#404040', my: 1, fontSize: '2rem' }}/>
              
              <Paper elevation={0} sx={{ border: `1px solid ${structuralBorder}`, backgroundColor: baseBg, my: 1, p: 3.5, borderRadius: '10px', width: {xs: '90%', md: '80%'} }}>
                <Typography variant='h5' sx={{ fontWeight: 800, color: brandCyan, fontSize: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase', mb: 1 }}>Standardize</Typography>
                <Typography variant='body1' sx={{ color: '#A0A0A0', lineHeight: 1.6 }}>The WrenchView engine processes the media, isolating the visual data and generating a clear corporate-approved voice narrative that clearly explains the engineering behind the recommended repair.</Typography>
              </Paper>
              
              <SouthIcon sx={{ color: '#404040', my: 1, fontSize: '2rem' }} />
              
              <Paper elevation={0} sx={{ border: `1px solid ${structuralBorder}`, backgroundColor: baseBg, mt: 2, p: 3.5, borderRadius: '10px', width: {xs: '90%', md: '80%'} }}>
                <Typography variant='h5' sx={{ fontWeight: 800, color: brandCyan, fontSize: '1.2rem', letterSpacing: '0.05em', textTransform: 'uppercase', mb: 1 }}>Transmit & Convert</Typography>
                <Typography variant='body1' sx={{ color: '#A0A0A0', lineHeight: 1.6 }}>The service advisor reviews and dispatches a secure, dealership branded interactive link via SMS or email, allowing the client to approve repairs seamlessly from their own device.</Typography>
              </Paper>
              
              <Button 
                variant="contained" 
                sx={{ 
                  width: {xs: '100%', md: '90%'},
                  py: 2, 
                  mt: 5, 
                  backgroundColor: brandCyan, 
                  color: '#000', 
                  fontWeight: 700,
                  boxShadow: `0px 4px 14px rgba(0, 242, 254, 0.25)`,
                  textTransform: 'none',
                  fontSize: '1.05rem',
                  '&:hover': { backgroundColor: '#FFFFFF' }
                }}
              >
                START YOUR FREE PILOT
              </Button>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ENTERPRISE CORE CAPABILITIES */}
      <Box sx={{ py: 12 }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant='h4' sx={{ fontWeight: 900, color: '#FFFFFF', fontSize: '2.5rem', letterSpacing: '-0.02em', mb: 1.5 }} align='center'>Institutional Scale. Quantifiable Impact.</Typography>
            <Typography variant='h6' align='center' sx={{ color: '#A0A0A0', fontWeight: 400, maxWidth: '700px', mx: 'auto', fontSize: '1.1rem' }}>The structural framework driving compliance, liability mitigation, and fixed-ops performance.</Typography>
          </Box>

          <TableContainer 
            component={Paper} 
            elevation={0}
            sx={{ 
              backgroundColor: baseBg,
              backgroundImage: 'none', 
              border: `1px solid ${structuralBorder}`,
              borderRadius: '12px',
              overflow: 'hidden',
              mt: 4,
              width: {xs: '100%', md: '75%'},
              margin: '0 auto'
            }}
          >
            <Table aria-label="customized table">
              <TableHead>
                <TableRow sx={{ borderBottom: `2px solid ${structuralBorder}` }}>
                  <TableCell sx={{ backgroundColor: surfaceBg, fontWeight: 700, fontSize: '0.95rem', color: brandCyan, py: 2.5, px: 3 }}>Core Capability</TableCell>
                  <TableCell align="left" sx={{ backgroundColor: surfaceBg, fontWeight: 700, fontSize: '0.95rem', color: brandCyan, py: 2.5, px: 3 }}>Enterprise Function</TableCell>
                  <TableCell align="left" sx={{ backgroundColor: surfaceBg, fontWeight: 700, fontSize: '0.95rem', color: brandCyan, py: 2.5, px: 3 }}>Institutional Impact</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { icon: <VideocamIcon sx={{ color: brandCyan }} />, title: "Guided Visual Capture", func: "Streamlined mobile video recording built directly into the technician's existing workflow.", impact: "Minimal training required; rapid deployment across high-volume bays." },
                  { icon: <GraphicEqIcon sx={{ color: brandCyan }} />, title: "Acoustic AI Transformation", func: "Strips out industrial background noise and synthesizes technician notes into a flawless, brand-aligned voiceover.", impact: "Guarantees a polished, premium client experience on every single send." },
                  { icon: <HttpsIcon sx={{ color: brandCyan }} />, title: "Secure Digital Custody", func: "Automated, centralized storage of all multi-point inspection videos linked to business records.", impact: "Mitigates liability, simplifies compliance, and creates an unassailable audit trail." },
                  { icon: <AssessmentIcon sx={{ color: brandCyan }} />, title: "Fixed-Ops Analytics", func: "Real-time dashboards tracking video completion rates, client watch times, and conversion metrics.", impact: "Gives corporate leadership micro and macro visibility into shop floor productivity." }
                ].map((row, index, arr) => (
                  <TableRow 
                    key={row.title}
                    sx={{ 
                      backgroundColor: baseBg,
                      '&:nth-of-type(odd)': { backgroundColor: surfaceBg },
                    }}
                  >
                    <TableCell sx={{ borderBottom: index === arr.length - 1 ? 'none' : `1px solid ${structuralBorder}`, py: 3, px: 3, width: '28%' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        {row.icon}
                        <Typography variant='body1' sx={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.95rem' }}>{row.title}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="left" sx={{ borderBottom: index === arr.length - 1 ? 'none' : `1px solid ${structuralBorder}`, py: 3, px: 3, color: '#D0D0D0', fontSize: '0.9rem', lineHeight: 1.5, width: '40%' }}>
                      {row.func}
                    </TableCell>
                    <TableCell align="left" sx={{ borderBottom: index === arr.length - 1 ? 'none' : `1px solid ${structuralBorder}`, py: 3, px: 3, color: '#D0D0D0', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      {row.impact}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      {/* CLOSING CTA */}
      <Box
        component="section"
        sx={{
          backgroundColor: '#1E1E1E',
          py: 6,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '700px',
            height: '700px',
            background: `radial-gradient(circle, rgba(0, 242, 254, 0.06) 0%, rgba(18, 18, 18, 0) 70%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          <Typography
            variant="h2"
            component="h2"
            sx={{
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: { xs: '2.5rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              mb: 3,
            }}
          >
            Scale Transparency.<br />
            <span style={{ color: brandCyan }}>Accelerate Approvals.</span>
          </Typography>

          <Typography
            variant="h6"
            component="p"
            sx={{
              color: '#A0A0A0',
              fontWeight: 400,
              fontSize: { xs: '1.1rem', md: '1.25rem' },
              lineHeight: 1.6,
              maxWidth: '620px',
              mx: 'auto',
              mb: 6,
            }}
          >
            Discover how WrenchView integrates into your existing DMS/workflow to drive service retention and protect your brand equity.
          </Typography>

          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              backgroundColor: brandCyan,
              color: '#000000',
              fontWeight: 700,
              fontSize: '1.1rem',
              textTransform: 'none',
              px: 5,
              py: 2,
              borderRadius: '8px',
              boxShadow: `0px 4px 20px rgba(0, 242, 254, 0.3)`,
              transition: 'all 0.3s ease-in-out',
              '&:hover': {
                backgroundColor: '#FFFFFF',
                boxShadow: `0px 6px 25px rgba(255, 255, 255, 0.4)`,
                transform: 'translateY(-2px)',
              },
            }}
          >
            Schedule a Pilot Program
          </Button>
        </Container>
      </Box>
            <Footer/>
      
    </Box>
  );
}

export default App;