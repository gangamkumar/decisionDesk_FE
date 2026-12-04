import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  LinearProgress,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BalanceIcon from '@mui/icons-material/Balance';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { useDecision } from '../context/DecisionContext';
import PageHeader from '../components/PageHeader';
import CriteriaRow from '../components/CriteriaRow';
import { toast } from 'react-toastify';


const CriteriaBuilder = () => {
  const navigate = useNavigate();
  const { currentDecision ,setCurrentDecision} = useDecision();

  const criteria = currentDecision.criteria || [];
  const totalWeight = criteria.reduce(
  (total, criterion) => total + Number(criterion.weight || 0),
  0
);

  const handleContinue = () => {
  if (totalWeight !== 100) {
    toast.error('Criteria weights must total exactly 100%');
    return;
  }

  navigate('/rate-compare');
};

  const handleCriterionChange = (id, field, value) => {
  if (field === 'weight') {
    const newTotal = criteria.reduce((total, criterion) => {
      return total + (
        criterion.id === id
          ? Number(value) || 0
          : Number(criterion.weight) || 0
      );
    }, 0);

    if (newTotal > 100) {
      toast.error('Total criteria weight cannot exceed 100%');
      return;
    }
  }

  setCurrentDecision((prev) => ({
    ...prev,
    criteria: (prev.criteria || []).map((criterion) =>
      criterion.id === id
        ? { ...criterion, [field]: value }
        : criterion
    ),
  }));
};

const handleDeleteCriterion = (id) => {
  setCurrentDecision((prev) => ({
    ...prev,
    criteria: (prev.criteria || []).filter(
      (criterion) => criterion.id !== id
    ),
  }));
};

const handleAddCriterion = () => {
  setCurrentDecision((prev) => ({
    ...prev,
    criteria: [
      ...(prev.criteria || []),
      {
        id: Date.now(),
        name: '',
        type: 'General',
        weight: 0,
      },
    ],
  }));
};

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <PageHeader
        title="Criteria & Weights Builder"
        subtitle="Specify what factors determine success. Allocate importance percentages totaling exactly 100%."
        step={2}
        totalSteps={4}
        backUrl="/create-decision"
        
      />

      {/* Dynamic Weight Indicator Banner */}
      <Card
        sx={{
          borderRadius: 3.5,
          border: '1px solid',
          borderColor: '#a7f3d0',
          bgcolor: '#f0fdf4',
          boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
          mb: 4,
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2,
              mb: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CheckCircleOutlineRoundedIcon sx={{ color: '#059669', fontSize: 28 }} />

              <Box>
             <Typography>
  Total Weight: {totalWeight}%
</Typography>

<Typography
  color={totalWeight === 100 ? 'success.main' : 'error.main'}
>
  {totalWeight === 100
    ? 'Balanced — Total is 100%'
    : `Please adjust weights to total 100% (Current: ${totalWeight}%)`}
</Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Chip
                label={`${totalWeight}% / 100%`}
                sx={{
                  bgcolor: '#d1fae5',
                  color: '#065f46',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  borderRadius: '8px',
                }}
              />

              <Button
                size="small"
                variant="outlined"
                startIcon={<BalanceIcon />}
                sx={{
                  borderRadius: 2,
                  bgcolor: '#ffffff',
                  color: '#4f46e5',
                  borderColor: 'rgba(99, 102, 241, 0.3)',
                  fontWeight: 600,
                  '&:hover': { bgcolor: '#f5f3ff' },
                }}
              >
                Distribute Equally
              </Button>
            </Box>
          </Box>

          {/* Progress bar */}
          <LinearProgress
            variant="determinate"
            value={totalWeight}
            sx={{
              height: 10,
              borderRadius: 5,
              bgcolor: '#e2e8f0',
              '& .MuiLinearProgress-bar': {
                borderRadius: 5,
                background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Criteria Rows Header and Actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            Decision Criteria ({criteria.length})
          </Typography>
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            Customize criteria such as price, quality, performance, convenience, and durability
          </Typography>
        </Box>

        <Button
  variant="contained"
  color="primary"
  startIcon={<AddCircleOutlineRoundedIcon />}
  onClick={handleAddCriterion}
  sx={{ borderRadius: 2 }}
>
  Add Criterion
</Button>
      </Box>

      {/* Criteria List */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
  {criteria.map((crit, index) => (
    <CriteriaRow
      key={crit.id}
      criterion={crit}
      index={index}
      totalCriteria={criteria.length}
      onCriterionChange={handleCriterionChange}
      onDelete={handleDeleteCriterion}
    />
  ))}
</Box>

      {/* Action Footer Navigation */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mt: 4,
          pt: 3,
          borderTop: '1px solid rgba(99, 102, 241, 0.12)',
        }}
      >
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/create-decision')}
          sx={{ color: '#64748b', fontWeight: 600 }}
        >
          Back to Options
        </Button>

        <Button
          variant="contained"
          color="primary"
          onClick={handleContinue}
          endIcon={<ArrowForwardIcon />}
          sx={{ px: 3, py: 1 }}
        >
          Continue to Rate & Compare
        </Button>
      </Box>
    </Container>
  );
};

export default CriteriaBuilder;