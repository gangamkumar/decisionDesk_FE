import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Chip,
} from '@mui/material';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import { useDecision } from '../context/DecisionContext';
import PageHeader from '../components/PageHeader';
import WinnerCard from '../components/WinnerCard';
import ScoreCard from '../components/ScoreCard';
import ComparisonChart from '../components/ComparisonChart';
import CriteriaWeightChart from '../components/CriteriaWeightChart';
import ComparisonTable from '../components/ComparisonTable';
import { toast } from 'react-toastify';

const Results = () => {
  const navigate = useNavigate();
  const {
  currentDecision,
  getCurrentResults,
  savedDecisions,
  setSavedDecisions,
} = useDecision();

  const options = currentDecision.options || [];
  const criteria = currentDecision.criteria || [];

 const resultData = getCurrentResults() || {
  rankedOptions: [],
  winner: null,
  runnerUp: null,
  breakdown: {},
};

const { rankedOptions, winner, runnerUp, breakdown } = resultData;
  const handleStartNew = () => {
    navigate('/create-decision');
  };

  

const handleSaveDecision = () => {
  if (!currentDecision.title?.trim()) {
    toast.error('Please enter a decision title first.');
    return;
  }

  const decisionToSave = {
    ...currentDecision,
    id: currentDecision.id || `decision_${Date.now()}`,
    savedAt: new Date().toISOString(),
    winner: winner || null,
    results: getCurrentResults(),
  };

  const updatedDecisions = [
    ...savedDecisions.filter(
      (decision) => decision.id !== decisionToSave.id
    ),
    decisionToSave,
  ];

  setSavedDecisions(updatedDecisions);

  localStorage.setItem(
    'savedDecisions',
    JSON.stringify(updatedDecisions)
  );

  toast.success('Decision saved successfully!');
};


  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <PageHeader
        title="Decision Analysis & Results"
        subtitle={`Evaluated matrix for "${currentDecision.title || 'New Work Laptop Selection'}" with weighted MCDA index.`}
        step={4}
        totalSteps={4}
        backUrl="/rate-compare"
        badge={currentDecision.category}
        
      />

      {/* WINNER CARD */}
      {winner && (
        <WinnerCard
          winner={winner}
          runnerUp={runnerUp}
          totalOptions={options.length}
        />
      )}

      {/* RANKED LIST OF OPTIONS */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1e1b4b' }}>
              Final Option Rankings
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              Calculated using: Contribution = (Rating / 10) × Weight%
            </Typography>
          </Box>
          <Chip
            label={`${rankedOptions.length} Options Evaluated`}
            size="small"
            sx={{ bgcolor: '#ede9fe', color: '#6d28d9', fontWeight: 600 }}
          />
        </Box>

        <Grid container spacing={2.5}>
          {rankedOptions.map((opt, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={opt.id}>
              <ScoreCard
                option={opt}
                rank={index + 1}
                topScore={winner?.score || 100}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CHARTS ROW: Bar Chart and Doughnut Chart */}
      <Grid container spacing={3.5} sx={{ mb: 5 }}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <ComparisonChart rankedOptions={rankedOptions} />
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <CriteriaWeightChart criteria={criteria} />
        </Grid>
      </Grid>

      {/* DETAILED SCORE COMPARISON TABLE */}
      <Box sx={{ mb: 6 }}>
        <ComparisonTable
          options={rankedOptions}
          criteria={criteria}
          ratings={currentDecision.ratings}
          breakdown={breakdown}
          winnerId={winner?.id}
        />
      </Box>

      {/* ACTION BUTTONS FOOTER */}
      <Box
        sx={{
          p: 3,
          bgcolor: '#ffffff',
          borderRadius: 3.5,
          border: '1px solid rgba(99, 102, 241, 0.12)',
          boxShadow: '0 4px 16px rgba(99, 102, 241, 0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/rate-compare')}
            startIcon={<RateReviewOutlinedIcon />}
            sx={{ borderRadius: 2 }}
          >
            Edit Ratings
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={handleSaveDecision}
            startIcon={<BookmarkBorderOutlinedIcon />}
            sx={{ borderRadius: 2 }}
          >
            Save Decision
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/saved-decisions')}
            startIcon={<BookmarkBorderOutlinedIcon />}
            sx={{ borderRadius: 2 }}
          >
            View Saved Decisions
          </Button>

          <Button
            variant="contained"
            color="secondary"
            onClick={handleStartNew}
            startIcon={<AddCircleOutlineRoundedIcon />}
            sx={{ borderRadius: 2 }}
          >
            Start New Decision
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Results;