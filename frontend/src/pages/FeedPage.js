import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Fab,
  Tooltip,
  Skeleton,
  Alert,
} from '@mui/material';
import { Add as AddIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import { fetchPosts } from '../api/posts';
import PostCard from '../components/PostCard';
import CreatePostModal from '../components/CreatePostModal';
import { useAuth } from '../context/AuthContext';

// Skeleton placeholder while posts load
const PostSkeleton = () => (
  <Box
    sx={{
      bgcolor: 'white',
      borderRadius: 2,
      p: 2,
      mb: 2,
      border: '1px solid rgba(212,160,23,0.1)',
    }}
  >
    <Box display="flex" alignItems="center" gap={1.5} mb={1.5}>
      <Skeleton variant="circular" width={40} height={40} />
      <Box flex={1}>
        <Skeleton width="30%" height={16} />
        <Skeleton width="15%" height={12} />
      </Box>
    </Box>
    <Skeleton height={16} />
    <Skeleton height={16} width="80%" />
    <Skeleton variant="rectangular" height={200} sx={{ mt: 1, borderRadius: 1 }} />
  </Box>
);

const FeedPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [totalPosts, setTotalPosts] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const loadPosts = useCallback(async (pageNum = 1, append = false) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);
      setError('');

      const data = await fetchPosts(pageNum, 10);

      if (append) {
        setPosts((prev) => [...prev, ...data.posts]);
      } else {
        setPosts(data.posts);
      }

      setHasNextPage(data.hasNextPage);
      setTotalPosts(data.totalPosts);
      setPage(data.currentPage);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadPosts(1);
  }, [loadPosts]);

  const handlePostCreated = (newPost) => {
    // Prepend new post to feed instantly
    setPosts((prev) => [newPost, ...prev]);
    setTotalPosts((prev) => prev + 1);
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
    setTotalPosts((prev) => prev - 1);
  };

  const handleLoadMore = () => {
    loadPosts(page + 1, true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#F5F5F0',
        pt: 3,
        pb: 8,
      }}
    >
      <Container maxWidth="sm">
        {/* Page header */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          <Box>
            <Typography variant="h5" fontWeight={800} color="#1A1A1A">
              TASK PLANET
            </Typography>
            {totalPosts > 0 && (
              <Typography variant="caption" color="text.secondary">
                {totalPosts} post{totalPosts !== 1 ? 's' : ''} shared
              </Typography>
            )}
          </Box>
          <Button
            startIcon={<RefreshIcon />}
            onClick={() => loadPosts(1)}
            size="small"
            variant="outlined"
            sx={{ borderColor: '#D4A017', color: '#D4A017' }}
          >
            Refresh
          </Button>
        </Box>

        {/* Create post hint card */}
        <Box
          onClick={() => setModalOpen(true)}
          sx={{
            bgcolor: 'white',
            borderRadius: 2,
            p: 2,
            mb: 3,
            border: '1px solid rgba(212,160,23,0.2)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            transition: 'box-shadow 0.2s',
            '&:hover': { boxShadow: '0 4px 16px rgba(212,160,23,0.15)' },
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: '#D4A017',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            {user?.username[0].toUpperCase()}
          </Box>
          <Box
            sx={{
              flex: 1,
              bgcolor: '#f5f5f0',
              borderRadius: 20,
              px: 2,
              py: 1.2,
              color: '#999',
              fontSize: '0.9rem',
              userSelect: 'none',
            }}
          >
            What's on your mind, {user?.username}?
          </Box>
        </Box>

        {/* Error state */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Loading skeleton */}
        {loading && (
          <>
            <PostSkeleton />
            <PostSkeleton />
            <PostSkeleton />
          </>
        )}

        {/* Empty state */}
        {!loading && posts.length === 0 && !error && (
          <Box textAlign="center" py={8}>
            <Typography fontSize={48} mb={1}>🌟</Typography>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Be the first to post!
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Share something with the community.
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setModalOpen(true)}
            >
              Create Post
            </Button>
          </Box>
        )}

        {/* Posts feed */}
        {!loading && posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onPostDeleted={handlePostDeleted}
          />
        ))}

        {/* Load more */}
        {hasNextPage && !loading && (
          <Box textAlign="center" mt={2}>
            <Button
              onClick={handleLoadMore}
              disabled={loadingMore}
              variant="outlined"
              sx={{ borderColor: '#D4A017', color: '#D4A017', px: 4 }}
              startIcon={loadingMore ? <CircularProgress size={16} /> : null}
            >
              {loadingMore ? 'Loading...' : 'Load More Posts'}
            </Button>
          </Box>
        )}
      </Container>

      {/* Floating action button */}
      <Tooltip title="Create Post" placement="left">
        <Fab
          color="primary"
          onClick={() => setModalOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
            bgcolor: '#D4A017',
            '&:hover': { bgcolor: '#B8860B' },
            boxShadow: '0 8px 20px rgba(212,160,23,0.4)',
          }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      {/* Create post modal */}
      <CreatePostModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onPostCreated={handlePostCreated}
      />
    </Box>
  );
};

export default FeedPage;
