import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Container,
  Box,
  Typography,
  TextField,
  MenuItem,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';

import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';

import { useDecision } from '../context/DecisionContext';
import { CATEGORIES } from '../utils/scoring';

import PageHeader from '../components/PageHeader';
import OptionCard from '../components/OptionCard';

import { toast } from 'react-toastify';

import {
  addDecision,
  updateDecision,
} from '../services/AllApis';


const CreateDecision = () => {

  const navigate = useNavigate();

  const { currentDecision, setCurrentDecision } = useDecision();


  // Initialize options from existing decision when editing
  const [options, setOptions] = useState(() =>
    currentDecision.options?.length
      ? currentDecision.options
      : [
          { id: 1, name: 'Option 1', description: '' },
          { id: 2, name: 'Option 2', description: '' },
        ]
  );


  // Add a new option
  const handleAddOption = () => {

    setOptions((prevOptions) => [
      ...prevOptions,
      {
        id: Date.now(),
        name: `Option ${prevOptions.length + 1}`,
        description: '',
      },
    ]);
  };


  // Delete an option
  const handleDeleteOption = (id) => {

    setOptions((prevOptions) =>
      prevOptions.filter((option) => option.id !== id)
    );
  };


  // Update option details
  const handleOptionChange = (id, field, value) => {

    setOptions((prevOptions) =>
      prevOptions.map((option) =>
        option.id === id
          ? { ...option, [field]: value }
          : option
      )
    );
  };


  // POST: Create or PUT: Update decision
  const handleContinue = async () => {

    if (
      !currentDecision.title?.trim() ||
      !currentDecision.category ||
      options.length < 2 ||
      options.some((option) => !option.name?.trim())
    ) {
      toast.error('Please enter the title, category and at least two options.');
      return;
    }

    try {

      const reqBody = {
        ...currentDecision,

        title: currentDecision.title.trim(),

        description: currentDecision.description?.trim() || '',

        category: currentDecision.category,

        options: options.map((option) => ({
          ...option,
          name: option.name.trim(),
          description: option.description?.trim() || '',
        })),

        updatedAt: new Date().toISOString(),
      };


      let response;

      if (currentDecision.id) {

        // Update existing decision
        response = await updateDecision(
          currentDecision.id,
          reqBody
        );

        toast.success('Decision updated successfully!');

      } else {

        // Create new decision
        reqBody.createdAt = new Date().toISOString();

        response = await addDecision(reqBody);

        toast.success('Decision created successfully!');
      }


      // Store backend response in Context
      setCurrentDecision({
        ...reqBody,
        ...response.data,
      });

      navigate('/criteria-builder');

    } catch (error) {

      console.error('Error saving decision:', error);

      toast.error('Failed to save decision. Please try again.');
    }
  };


  // Return to Home
  const handleGoHome = () => {

    setCurrentDecision({
      id: '',
      title: '',
      description: '',
      category: '',
      options: [],
      criteria: [
        { id: 1, name: 'Price', type: 'Cost / Price', weight: 40 },
        { id: 2, name: 'Quality', type: 'Quality', weight: 35 },
        { id: 3, name: 'Performance', type: 'Performance', weight: 25 },
      ],
      ratings: {},
    });

    setOptions([
      { id: 1, name: 'Option 1', description: '' },
      { id: 2, name: 'Option 2', description: '' },
    ]);

    navigate('/');
  };


  return (

    <Container maxWidth="lg" sx={{ py: 4 }}>

      {/* Page Header */}
      <PageHeader
        title="Create a New Decision"
        subtitle="Start by naming your decision problem and listing the candidate options you wish to evaluate."
        step={1}
        totalSteps={4}
        backUrl="/"
      />


      <Grid container spacing={4}>

        {/* Left Column: Decision Details */}
        <Grid size={{ xs: 12, md: 5 }}>

          <Card
            sx={{
              borderRadius: 3.5,
              border: '1px solid rgba(99, 102, 241, 0.12)',
              boxShadow: '0 4px 16px rgba(99, 102, 241, 0.05)',
              mb: 3,
            }}
          >

            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#1e1b4b',
                  mb: 2.5,
                }}
              >
                Decision Overview
              </Typography>


              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2.5,
                }}
              >

                {/* Decision Title */}
                <TextField
                  label="Decision Title"
                  placeholder="e.g. Choosing a New CRM Platform"
                  variant="outlined"
                  required
                  fullWidth
                  value={currentDecision.title || ''}
                  onChange={(e) =>
                    setCurrentDecision((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                  }}
                />


                {/* Category */}
                <TextField
                  select
                  fullWidth
                  label="Category"
                  value={currentDecision.category || ''}
                  onChange={(e) =>
                    setCurrentDecision((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                >

                  <MenuItem value="" disabled>
                    Select a category
                  </MenuItem>

                  {CATEGORIES.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}

                </TextField>


                {/* Description */}
                <TextField
                  label="Description / Context (Optional)"
                  placeholder="Explain why this decision matters, who is involved, or key constraints..."
                  variant="outlined"
                  fullWidth
                  multiline
                  rows={3}
                  value={currentDecision.description || ''}
                  onChange={(e) =>
                    setCurrentDecision((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                    },
                  }}
                />

              </Box>

            </CardContent>

          </Card>


          {/* Tips Card */}
          <Box
            sx={{
              p: 2.5,
              borderRadius: 3.5,
              bgcolor: '#ede9fe',
              border: '1px solid rgba(139, 92, 246, 0.25)',
              display: 'flex',
              gap: 1.5,
            }}
          >

            <LightbulbOutlinedIcon
              sx={{ color: '#7c3aed', mt: 0.3 }}
            />

            <Box>

              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 700,
                  color: '#5b21b6',
                }}
              >
                Pro-Tip for Options
              </Typography>

              <Typography
                variant="caption"
                sx={{
                  color: '#64748b',
                  lineHeight: 1.6,
                  display: 'block',
                  mt: 0.5,
                }}
              >
                Compare mutually exclusive choices (e.g. 2 to 6 options work
                best). You can add descriptions to keep specific advantages
                in mind when rating.
              </Typography>

            </Box>

          </Box>

        </Grid>


        {/* Right Column: Options */}
        <Grid size={{ xs: 12, md: 7 }}>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              mb: 2,
            }}
          >

            <Box>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#1e1b4b',
                }}
              >
                Options to Compare ({options.length})
              </Typography>

              <Typography
                variant="caption"
                sx={{ color: '#64748b' }}
              >
                Minimum 2 options required to perform comparative analysis
              </Typography>

            </Box>


            <Button
              variant="outlined"
              color="primary"
              startIcon={<AddCircleOutlineRoundedIcon />}
              onClick={handleAddOption}
              sx={{
                borderRadius: 2,
                fontWeight: 600,
                borderColor: 'rgba(99, 102, 241, 0.3)',
                bgcolor: '#ffffff',
              }}
            >
              Add Option
            </Button>

          </Box>


          {/* Option Cards */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2.5,
            }}
          >

            {options.map((option, index) => (

              <OptionCard
                key={option.id}
                option={option}
                index={index}
                totalOptions={options.length}
                onOptionChange={handleOptionChange}
                onDelete={handleDeleteOption}
              />

            ))}

          </Box>


          {/* Footer Navigation */}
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
              onClick={handleGoHome}
              sx={{
                color: '#64748b',
                fontWeight: 600,
              }}
            >
              Return Home
            </Button>


            <Button
              variant="contained"
              color="primary"
              onClick={handleContinue}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 3,
                py: 1,
              }}
            >
              Continue to Criteria Builder
            </Button>

          </Box>

        </Grid>

      </Grid>

    </Container>

  );
};

export default CreateDecision;
