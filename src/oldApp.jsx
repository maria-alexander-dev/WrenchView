import heroImg from './assets/WrenchView_Hero_R.png'
import logo from './assets/WrenchView_Logo_Full.png'
import customerProblemImg from './assets/problem_commuincation_angrycustomer.jpg'
import customerSolutionImg from './assets/solution_happycustomer.jpg'
import workflowImg from './assets/workflow.png'
import Highlights from './Highlights';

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
  return (
    <Box sx={{backgroundColor: '#121212'}}>
    <AppBar position="static" sx={{backgroundColor: 'inherit' }}>
      <Toolbar disableGutters sx={{p: 4, display: 'flex', justifyContent: 'space-between'}}>
        <Box component='img' src={logo} sx={{height: '80px'}}/>
        <Box>
          <List sx={{display: 'flex', justifyContent: 'end', textTransform: 'uppercase'}}>
            <ListItem sx={{color: 'inherit'}}>
              <Link underline='none' color='string' variant='body1'>Product</Link>
            </ListItem>
            <ListItem>
              <Link underline='none' color='string' variant='body1'>Features</Link>
            </ListItem>
            <ListItem>
              <Link underline='none' color='string' variant='body1'>Analytics</Link>
            </ListItem>
            <ListItem>
              <Link underline='none' color='string' variant='body1'>Enterprise</Link>
            </ListItem>
            <ListItem>
              <Link underline='none' color='string' variant='body1'>Demo</Link>
            </ListItem>
            <ListItem>
              <Link underline='none' color='string' variant='body1'>Login</Link>
            </ListItem>
          </List>
        </Box>
      </Toolbar>
    </AppBar>
      {/* hero section */}
      <Box sx={{ flexGrow: 1, width: '100%', backgroundColor: 'inherit', color: '#f5f2f2'}}>
        <Grid container spacing={2}>
          <Grid 
            size={{ xs: 12, md: 7 }}
            sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'center', 
              padding: { xs: 4, md: 8 }
            }}
          >
            <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
              Standardize your bay. Elevate your service drive.
            </Typography>
            <Typography variant="h4">
              Enterprise Video Diagnostic Reports Powered by AI Voiceovers
            </Typography>
            <Typography variant="body1" sx={{color: '#B0BEC5'}}>
              WrenchView standardizes the service bay communication for elite dealerships. Capture vehicle multi-point inspection on video, apply professional AI narration that mirrors your brand voice, and deliver a seamless, high-converting digital consulting experience directly to the customer.
            </Typography>
            <Box>
              <Grid container spacing={2} sx={{py: 5}}>
                <Grid size={6}>
                  <Button variant="contained" sx={{width: '100%', backgroundColor: '#00f2fe', color: '#000', fontWeight: 'bold'}}>START YOUR FREE PILOT</Button>
                </Grid>
                <Grid size={6}>
                  <Button variant="outlined" sx={{width: '100%', borderColor: '#00f2fe', color: 'inherit', fontWeight: 'bold'}}>REQUEST A DEMO</Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box component='img' src={heroImg} sx={{ width: '100%', height: 'auto' }} />
          </Grid>
        </Grid>
      </Box>
      
      
      {/* PROBLEM STATEMENT AND SOLUTION */}
      <Box sx={{width: '100%', backgroundColor: '#121212'}}>
        <Grid container spacing={4}
          sx={{display: 'flex',  
              justifyContent: 'center',
              py: 8}}
        >

          <Grid size={12} align='center'>
            <Typography variant='h2' sx={{color: '#f5f2f2', fontWeight: 'bold', textTransform: 'uppercase'}}>WRENCHVIEW: <Box component='span' sx={{ color: '#00f2fe' }}>CLOSING</Box> THE COMMUNICATION GAP</Typography>
          </Grid>

          <Grid size={5} >
            <Card variant="outlined" sx={{borderColor: '#78909C', display: 'flex', flexDirection: 'column', height: '100%', width: '100%', backgroundColor: '#1E1E1E'}}>
            <CardHeader align='center' title='The Challenge: Inconsistent Communication' sx={{color: '#f5f2f2', backgroundColor: '#78909C', textTransform: 'uppercase'}}/>
            <CardContent>
              <Grid container spacing={3} alignItems='center'>
                <Grid size={{xs: 12, md: 6}}>
                  <CardMedia
                    sx={{ height: '100%' }}
                    image={customerProblemImg}
                    title="The Challenge: Inconsistent Communication"
                  />
                </Grid>
                <Grid size={{xs: 12, md: 6}}>
                  <Typography variant='body1'>
                    <List component='ul' sx={{color: '#f5f2f2', listStyle: 'disc', pl: 3}}>
                      <ListItem component="li" sx={{ display: 'list-item' }}>Inconsistent messaging and varied technician skills.</ListItem>
                      <ListItem component="li" sx={{ display: 'list-item' }}>Noisy service bays drowning out important diagnostics.</ListItem>
                      <ListItem component="li" sx={{ display: 'list-item' }}>Confusing customer communication lowering CSI scores.</ListItem>
                      <ListItem component="li" sx={{ display: 'list-item' }}>Unguided video capture producing an unpolished visual narrative that undermines customer trust.</ListItem>
                    </List>
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
            </Card>
          </Grid>
            
            <Grid size={5} sx={{ 
              height: '100%',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(0, 242, 254, 0.1) !important'}}>
              <Card variant="outlined" sx={{border: '3px solid #00f2fe', display: 'flex', flexDirection: 'column', height: '100%', width: '100%', backgroundColor: '#1E1E1E'}}>
                <CardHeader align='center' title='The Solution: Standardized Intelligence' sx={{color: '#000', backgroundColor: '#00f2fe', textTransform: 'uppercase', fontWeight: 'bold'}}/>
                <CardContent>
                  <Grid container spacing={3} alignItems='center'>
                    <Grid size={{xs: 12, md: 6}}>
                      <CardMedia
                        sx={{ height: '100%' }}
                        image={customerSolutionImg}
                        title="The Challenge: Inconsistent Communication"
                      />
                    </Grid>
                    <Grid size={{xs: 12, md: 6}}>
                      <Typography variant='body1'>
                        <List component='ul' sx={{color: '#f5f2f2', listStyle: 'disc', pl: 3}}>
                          <ListItem component="li" sx={{ display: 'list-item' }}>AI-driven voiceovers replace shop noise with crystal-clear audio.</ListItem>
                          <ListItem component="li" sx={{ display: 'list-item' }}>Consistently articulate descriptions reflecting OEM standards.</ListItem>
                          <ListItem component="li" sx={{ display: 'list-item' }}>Standardized inspection flow for professional quality control.</ListItem>
                          <ListItem component="li" sx={{ display: 'list-item' }}>Improved trust, higher approval rates, and protected brand integrity.</ListItem>
                        </List>
                      </Typography>
                      <Button variant="contained" sx={{width: '100%', backgroundColor: '#00f2fe', color: '#000', fontWeight: 'bold'}}>EXPERIENCE THE CLARITY</Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
        </Grid>
      </Box>

      {/* FEATURE HIGHLIGHTS SECTION */}
      <Highlights/>    

      {/* WORKFLOW SECTION */}
      <Box sx={{backgroundColor: '#1E1E1E', width: '100%'}}>
      <Typography variant='h4' align='center' sx={{fontWeight: 'bold', color: '#f5f2f2', py: 5}}>Turning Multi-Point Inspections into High-Converting Customer Video Reports</Typography>
        <Grid container spacing={1}>
          <Grid size={6}>
            <Box align='right' component='img' src={workflowImg} sx={{height: '100%'}} />
          </Grid>
          <Grid size={6} align='center'>
          
            <Paper square={false} elevation={8} align='center' sx={{boxShadow: '0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(0, 242, 254, 0.1) !important', backgroundColor: '#121212', borderColor: '#00f2fe', width: '60%', mt: 4, mb: 2, p: 3, color: '#f5f2f2'}}>
              <Typography variant='h5' sx={{fontWeight: 'bold', textTransform: 'uppercase'}}>Capture</Typography>
              <Typography variant='body1'>The technician documents the vehicle health on the bay floor, noting specific components that require attention.</Typography>
            </Paper>
            <SouthIcon fontSize="large" sx={{color: '#f5f2f2'}}/>
            <Paper square={false} elevation={8} align='center' sx={{boxShadow: '0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(0, 242, 254, 0.1) !important', backgroundColor: '#121212', borderColor: '#00f2fe', width: '60%', my: 2, p: 3, color: '#f5f2f2'}}>
              <Typography variant='h5' sx={{fontWeight: 'bold', textTransform: 'uppercase'}}>Standardize</Typography>
              <Typography variant='body1'>The WrenchView engine processes the media, isolating the visual data and generating a clear corporate-approved voice narrative that clearly explains the engineering behind the recommended repair.</Typography>
            </Paper>
            <SouthIcon fontSize="large" sx={{color: '#f5f2f2'}} />
            <Paper square={false} elevation={8} align='center' sx={{boxShadow: '0 0 15px rgba(0, 242, 254, 0.3), 0 0 30px rgba(0, 242, 254, 0.1) !important', backgroundColor: '#121212', borderColor: '#00f2fe', width: '60%', mt: 2, p: 3, color: '#f5f2f2'}}>
              <Typography variant='h5' sx={{fontWeight: 'bold', textTransform: 'uppercase'}}>Transmit & Convert</Typography>
              <Typography variant='body1'>The service advisor reviews and dispatches a secure, dealership branded interactive link via SMS or email, allowing the client to approve repairs seamlessly from their own device.</Typography>
            </Paper>
            <Button variant="contained" sx={{width: '65%', py: 2, mt: 5, backgroundColor: '#00f2fe', color: '#000', fontWeight: 'bold'}}>START YOUR FREE PILOT</Button>
          </Grid>
        </Grid>
      </Box>
      {/* ENTERPRISE CORE CAPABILITES */}
      <Box sx={{py: 6}}>
      <Typography variant='h4' sx={{fontWeight: 'bold', color: '#f5f2f2'}} align='center'>Institutional Scale. Quantifiable Impact.</Typography>
      <Typography variant='h6' align='center' sx={{color: '#f5f2f2'}}>The structural framework driving compliance, liability mitigation, and fixed-ops performance.</Typography>

            <TableContainer 
      component={Paper} 
      elevation={4}
      sx={{ 
        backgroundColor: '#121212',
        backgroundImage: 'none', // Removes default MUI Paper dark overlay
        border: '2px solid #00f2fe',
        borderRadius: 2,
        overflow: 'hidden',
        width: '75%',
        margin: '0 auto',
        mt: 4
      }}
    >
      <Table aria-label="customized table">
        <TableHead>
          <TableRow sx={{ borderBottom: '2px solid #00f2fe', textTransform: 'uppercase' }}>
            <TableCell 
              align='center'
              sx={{ 
                backgroundColor: '#00f2fe', 
                fontWeight: 700, 
                fontSize: '1rem',
                color: '#121212',
                borderRight: '1px solid #00f2fe' 
              }}
            >
              Core Capability
            </TableCell>
            <TableCell 
              align="center" 
              sx={{ 
                backgroundColor: '#00f2fe', 
                fontWeight: 700, 
                fontSize: '1rem',
                color: '#121212',
                borderRight: '1px solid #00f2fe'
              }}
            >
              Enterprise Function
            </TableCell>
            <TableCell 
              align="center" 
              sx={{ 
                backgroundColor: '#00f2fe', 
                fontWeight: 700, 
                fontSize: '1rem',
                color: '#121212' 
              }}
            >
              Institutional Impact
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
        {/* Row 1 */}
        <TableRow 
            sx={{ 
              backgroundColor: '#121212',
              '&:nth-of-type(odd)': { backgroundColor: '#1E1E1E', py: 4 },
              '& td': { borderBottom: '1px solid #4B636E', color: '#E0E0E0', py: 4 }
            }}
          >
            <TableCell sx={{ fontWeight: 600, borderRight: '1px solid #4B636E'}}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'left' }}>
              <Box component='span'><VideocamIcon fontSize='large' sx={{color: '#00f2fe'}}/></Box>
              <Typography variant='body1' sx={{fontWeight: 600, ml: 1}}>Guided Visual Capture</Typography>
            </Box>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #4B636E' }}>
              <Typography variant='body1'>Streamlined mobile video recording built directly into the technician's existing workflow.</Typography>
            </TableCell>
            <TableCell align="center">
             <Typography variant='body1'>Minimal training required; rapid deployment across high-volume bays.</Typography>
            </TableCell>
          </TableRow>

          {/* Row 2 */}
          <TableRow 
            sx={{ 
              backgroundColor: '#121212',
              '&:nth-of-type(odd)': { backgroundColor: '#1E1E1E', py: 4 },
              '& td': { borderBottom: '1px solid #4B636E', color: '#E0E0E0', py: 4 }
            }}
          >
            <TableCell sx={{ fontWeight: 600, borderRight: '1px solid #4B636E'}}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'left' }}>
              <Box component='span'><GraphicEqIcon fontSize='large' sx={{color: '#00f2fe'}}/></Box>
              <Typography variant='body1' sx={{fontWeight: 600, ml: 1}}>Acoustic AI Transformation</Typography>
            </Box>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #4B636E' }}>
              <Typography variant='body1'>Strips out industrial background noise and synthesizes technician notes into a flawless, brand-aligned voiceover.</Typography>
            </TableCell>
            <TableCell align="center">
              <Typography variant='body1'>Guarantees a polished, premium client experience on every single send.</Typography>
            </TableCell>
          </TableRow>

          {/* Row 3 */}
          <TableRow 
            sx={{ 
              backgroundColor: '#121212',
              '&:nth-of-type(odd)': { backgroundColor: '#1E1E1E', py: 4 },
              '& td': { borderBottom: '1px solid #4B636E', color: '#E0E0E0', py: 4 }
            }}
          >
            <TableCell sx={{ fontWeight: 600, borderRight: '1px solid #4B636E'}}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'left' }}>
              <Box component='span'><HttpsIcon fontSize='large' sx={{color: '#00f2fe'}}/></Box> 
              <Typography variant='body1' sx={{fontWeight: 600, ml: 1}}>Secure Digital Custody</Typography>
            </Box>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #4B636E' }}>
              <Typography variant='body1'>Automated, centralized storage of all multi-point inspection videos linked to business records.</Typography>
            </TableCell>
            <TableCell align="center">
              <Typography variant='body1'>Mitigates liability, simplifies compliance, and creates an unassailable audit trail.</Typography>
            </TableCell>
          </TableRow>

          {/* Row 4 */}
          <TableRow 
            sx={{ 
              backgroundColor: '#121212',
              '&:nth-of-type(odd)': { backgroundColor: '#1E1E1E', py: 4 },
              '& td': { borderBottom: 'none', color: '#E0E0E0', py: 4 } // Removes last row border
            }}
          >
            <TableCell sx={{ borderRight: '1px solid #4B636E'}}>
             <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'left' }}>
              <Box component='span'><AssessmentIcon fontSize='large' sx={{color: '#00f2fe'}}/></Box> 
              <Typography variant='body1' sx={{fontWeight: 600, ml: 1}}>Fixed-Ops Analytics</Typography>
             </Box>
             </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #4B636E' }}>
              <Typography variant='body1'>Real-time dashboards tracking video completion rates, client watch times, and conversion metrics.</Typography>
            </TableCell>
            <TableCell align="center">
              <Typography variant='body1'>Gives corporate leadership micro and macro visibility into shop floor productivity.</Typography>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>

      </Box>


      {/* CLOSING CTA */}

      <Box
      component="section"
      sx={{
        backgroundColor: '#121212',
        py: { xs: 10, md: 14 },
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic Background Glow Effect to break the boxy feel */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: `radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, rgba(18, 18, 18, 0) 70%)`,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <Container 
        maxWidth="md" 
        sx={{ 
          position: 'relative', 
          zIndex: 2, 
          textAlign: 'center' 
        }}
      >
       

        {/* Main Headline */}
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
          <span style={{ color: '#00f2fe' }}>Accelerate Approvals.</span>
        </Typography>

        {/* Paragraph Body */}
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

        {/* High-Impact Interactive CTA Button */}
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{
            backgroundColor: '#00f2fe',
            color: '#000000',
            fontWeight: 700,
            fontSize: '1.1rem',
            textTransform: 'none',
            px: 5,
            py: 2,
            borderRadius: '8px',
            boxShadow: `0px 4px 20px rgba(0, 229, 255, 0.3)`,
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
              

    </Box>
  )
}

export default App

// #121212	Primary Background	Use for the main viewport canvas background. This ultra-dark carbon base makes diagnostic videos and cards pop.
// #1E1E1E	Surface / Card Background	Use for background.paper. Best for vehicle info cards, diagnostic timelines, and sidebar containers to create depth.
// #00f2fe	Accent / Brand Color (Electric Cyan)	Use for primary.main. Perfect for active states, primary buttons, AI voiceover waves, and critical diagnostic highlight rings.
// #63FFFF	Hover / Light Accent	Use for primary.light. Ideal for icon hover states, tooltips, or subtle borders on focused elements.
// #00B2CC	Pressed / Dark Accent	Use for primary.dark. Ideal for button pressed/active states or gradient endings.
// #78909C	Muted Accent (Slate/Steel)	Use for secondary.main. Great for structural lines, non-critical icons, and secondary utility buttons.
// #4B636E	Disabled / Subtle Border	Use for secondary.dark. Perfect for disabled buttons, table grid lines, or divider rules.
// #f5f2f2	Primary Text / High Contrast	Use for headers, critical telemetry numbers, and text sitting on dark backgrounds.
// #B0BEC5	Secondary Text	Use for body copy, timestamps, metadata, and placeholder text to reduce eye strain.
// #000000	Contrast Text	Used exclusively for text layered on top of the Electric Cyan accent elements to ensure crisp readability.