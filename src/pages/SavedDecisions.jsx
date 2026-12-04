import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Container,
  Box,
  TextField,
  MenuItem,
  Button,
  Grid,
  InputAdornment,
  Chip,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded';
import SortIcon from '@mui/icons-material/Sort';
import FilterListIcon from '@mui/icons-material/FilterList';

import { useDecision } from '../context/DecisionContext';
import { CATEGORIES } from '../utils/scoring';

import PageHeader from '../components/PageHeader';
import DecisionCard from '../components/DecisionCard';
import EmptyState from '../components/EmptyState';

import { toast } from 'react-toastify';

import {
  getAllDecisions,
  addDecision,
  deleteDecision,
} from '../services/AllApis';


const SavedDecisions = () => {

  const navigate = useNavigate();

  const {
    savedDecisions,
    setSavedDecisions,
    setCurrentDecision,
  } = useDecision();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');


  // GET: Fetch all decisions
  const fetchDecisions = async () => {
    try {
      const response = await getAllDecisions();
      setSavedDecisions(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load decisions');
    }
  };

  useEffect(() => {
    fetchDecisions();
  }, []);


  // Search, filter and sort decisions
  const filteredDecisions = useMemo(() => {

    let result = savedDecisions.filter((dec) => {

      const query = searchTerm.toLowerCase();

      const matchesSearch =
        (dec.title || '').toLowerCase().includes(query) ||
        (dec.description || '').toLowerCase().includes(query) ||
        (dec.options || []).some((option) =>
          (option.name || '').toLowerCase().includes(query)
        );

      const matchesCategory =
        selectedCategory === 'All' ||
        dec.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    result = [...result].sort((a, b) => {

      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);

      return sortBy === 'newest'
        ? dateB - dateA
        : dateA - dateB;
    });

    return result;

  }, [savedDecisions, searchTerm, selectedCategory, sortBy]);


  // Navigate to Create Decision
  const handleStartNew = () => {
    navigate('/create-decision');
  };


  // DELETE: Remove a decision
  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      'Are you sure you want to delete this decision?'
    );

    if (!confirmed) return;

    try {
      await deleteDecision(id);

      setSavedDecisions((prev) =>
        prev.filter((decision) => decision.id !== id)
      );

      toast.success('Decision deleted successfully!');

    } catch (error) {
      console.error(error);
      toast.error('Failed to delete decision');
    }
  };


  // POST: Duplicate a decision
  const handleDuplicate = async (decision) => {

    try {

      const {
        id,
        ...decisionData
      } = decision;

      const newOptionIds = {};
      const newCriterionIds = {};

      const options = (decision.options || []).map((option) => {

        const newId = `option_${Date.now()}_${Math.random()
          .toString(36).slice(2, 7)}`;

        newOptionIds[option.id] = newId;

        return {
          ...option,
          id: newId,
        };
      });


      const criteria = (decision.criteria || []).map((criterion) => {

        const newId = `criterion_${Date.now()}_${Math.random()
          .toString(36).slice(2, 7)}`;

        newCriterionIds[criterion.id] = newId;

        return {
          ...criterion,
          id: newId,
        };
      });


      const ratings = {};

      Object.entries(decision.ratings || {}).forEach(
        ([optionId, criterionRatings]) => {

          const newOptionId = newOptionIds[optionId];

          if (!newOptionId) return;

          ratings[newOptionId] = {};

          Object.entries(criterionRatings || {}).forEach(
            ([criterionId, rating]) => {

              const newCriterionId = newCriterionIds[criterionId];

              if (newCriterionId) {
                ratings[newOptionId][newCriterionId] = rating;
              }
            }
          );
        }
      );


      const duplicate = {
        ...decisionData,
        title: `${decision.title} (Copy)`,
        options,
        criteria,
        ratings,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };


      const response = await addDecision(duplicate);

      setSavedDecisions((prev) => [
        ...prev,
        response.data,
      ]);

      toast.success('Decision duplicated successfully!');

    } catch (error) {
      console.error(error);
      toast.error('Failed to duplicate decision');
    }
  };


  // Edit a decision
  const handleEdit = (decision) => {

    setCurrentDecision(decision);

    navigate('/create-decision', {
      state: {
        editingDecisionId: decision.id,
      },
    });
  };


  return (

    <Container maxWidth="lg" sx={{ py: 4 }}>

      {/* Page Header */}
      <PageHeader
        title="Saved Decisions"
        subtitle="Manage, duplicate, inspect, and refine your multi-criteria decision evaluations in your workspace."
        actions={
          <Button
            variant="contained"
            color="primary"
            onClick={handleStartNew}
            startIcon={<AddCircleOutlineRoundedIcon />}
            sx={{ px: 2.5, py: 1 }}
          >
            Create Decision
          </Button>
        }
      />


      {/* Search and Filter */}
      <Box
        sx={{
          p: 2.5,
          bgcolor: '#ffffff',
          borderRadius: 3.5,
          border: '1px solid rgba(99, 102, 241, 0.12)',
          boxShadow: '0 4px 16px rgba(99, 102, 241, 0.04)',
          mb: 4,
        }}
      >

        <Grid container spacing={2} alignItems="center">

          {/* Search */}
          <Grid size={{ xs: 12, md: 5 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search by title, description, or option names..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#94a3b8' }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />
          </Grid>


          {/* Category Filter */}
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <TextField
              select
              fullWidth
              size="small"
              label="Category Filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <FilterListIcon
                        sx={{ color: '#94a3b8', fontSize: 20 }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            >

              <MenuItem value="All">All Categories</MenuItem>

              {CATEGORIES.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}

            </TextField>
          </Grid>


          {/* Sort */}
          <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
            <TextField
              select
              fullWidth
              size="small"
              label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SortIcon
                        sx={{ color: '#94a3b8', fontSize: 20 }}
                      />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            >

              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="oldest">Oldest First</MenuItem>

            </TextField>
          </Grid>

        </Grid>


        {/* Category Chips */}
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            mt: 2,
            flexWrap: 'wrap',
            pt: 1,
            borderTop: '1px solid #f1f0fa',
          }}
        >

          <Chip
            label="All"
            size="small"
            clickable
            onClick={() => setSelectedCategory('All')}
            color={
              selectedCategory === 'All'
                ? 'primary'
                : 'default'
            }
          />

          {CATEGORIES.slice(0, 5).map((cat) => (

            <Chip
              key={cat}
              label={cat}
              size="small"
              clickable
              onClick={() => setSelectedCategory(cat)}
              color={
                selectedCategory === cat
                  ? 'primary'
                  : 'default'
              }
            />

          ))}

        </Box>

      </Box>


      {/* Decisions Grid */}
      {filteredDecisions.length > 0 ? (

        <Grid container spacing={3}>

          {filteredDecisions.map((dec) => (

            <Grid size={{ xs: 12, md: 4 }} key={dec.id}>

              <DecisionCard
                decision={dec}

                onView={() => {
                  setCurrentDecision(dec);
                  navigate('/results');
                }}

                onEdit={() => handleEdit(dec)}

                onDuplicate={() => handleDuplicate(dec)}

                onDelete={() => handleDelete(dec.id)}
              />

            </Grid>

          ))}

        </Grid>

      ) : (

        <EmptyState
          title={
            searchTerm || selectedCategory !== 'All'
              ? 'No matching decisions found'
              : 'No saved decisions yet'
          }

          description={
            searchTerm || selectedCategory !== 'All'
              ? 'Try modifying your search term or clearing the category filter.'
              : 'Create your first decision model to evaluate choices and save results for future reference.'
          }

          actionText="Create a Decision"

          onAction={handleStartNew}

          actionIcon={<AddCircleOutlineRoundedIcon />}
        />

      )}

    </Container>

  );
};

export default SavedDecisions;
