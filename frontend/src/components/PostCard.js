import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Avatar,
  Box,
  IconButton,
  Button,
  TextField,
  Collapse,
  Divider,
  Chip,
  Tooltip,
} from '@mui/material';
import {
  Favorite as HeartFilledIcon,
  FavoriteBorder as HeartIcon,
  ChatBubbleOutline as CommentIcon,
  Send as SendIcon,
  Delete as DeleteIcon,
  ExpandMore as ExpandIcon,
  ExpandLess as CollapseIcon,
} from '@mui/icons-material';
import { likePost, addComment, deleteComment, deletePost } from '../api/posts';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

// Format time elapsed (e.g., "2 hours ago")
const timeAgo = (dateString) => {
  const now = new Date();
  const past = new Date(dateString);
  const diffMs = now - past;
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay}d ago`;
  return past.toLocaleDateString();
};

const PostCard = ({ post, onPostDeleted }) => {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(post.comments || []);
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);
  const [loadingLike, setLoadingLike] = useState(false);
  const [loadingComment, setLoadingComment] = useState(false);

  const isLiked = user && likes.some((id) => id === user._id || id?._id === user._id);
  const isOwner = user && post.user === user._id;

  const handleLike = async () => {
    if (!user) return;
    setLoadingLike(true);
    try {
      const res = await likePost(post._id);
      setLikes(res.likes);
    } catch (err) {
      toast.error('Failed to update like');
    } finally {
      setLoadingLike(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setLoadingComment(true);
    try {
      const res = await addComment(post._id, commentText.trim());
      setComments((prev) => [...prev, res.comment]);
      setCommentText('');
      setShowComments(true);
    } catch (err) {
      toast.error('Failed to add comment');
    } finally {
      setLoadingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(post._id, commentId);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
      toast.success('Comment deleted');
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  const handleDeletePost = async () => {
    try {
      await deletePost(post._id);
      toast.success('Post deleted');
      onPostDeleted(post._id);
    } catch (err) {
      toast.error('Failed to delete post');
    }
  };

  return (
    <Card
      sx={{
        mb: 2,
        transition: 'transform 0.15s, box-shadow 0.15s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        },
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* Header: Avatar + Username + Time */}
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={1.5}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Avatar
              sx={{
                bgcolor: '#D4A017',
                width: 40,
                height: 40,
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              {post.username[0].toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
                {post.username}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {timeAgo(post.createdAt)}
              </Typography>
            </Box>
          </Box>

          {/* Delete post (owner only) */}
          {isOwner && (
            <Tooltip title="Delete post">
              <IconButton
                size="small"
                onClick={handleDeletePost}
                sx={{ color: '#ccc', '&:hover': { color: '#E53935' } }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>

        {/* Post text */}
        {post.text && (
          <Typography variant="body2" sx={{ mb: post.image ? 1.5 : 0, lineHeight: 1.7 }}>
            {post.text}
          </Typography>
        )}
      </CardContent>

      {/* Post image */}
      {post.image && (
        <CardMedia
          component="img"
          image={post.image}
          alt="Post image"
          sx={{
            maxHeight: 400,
            objectFit: 'contain',
            bgcolor: '#f9f9f7',
            borderTop: '1px solid rgba(0,0,0,0.05)',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
          }}
        />
      )}

      {/* Action bar: Like + Comment counts */}
      <CardActions sx={{ px: 2, pt: 1, pb: 0.5 }}>
        {/* Like button */}
        <Box display="flex" alignItems="center">
          <IconButton
            onClick={handleLike}
            disabled={loadingLike}
            size="small"
            sx={{
              color: isLiked ? '#E53935' : '#aaa',
              transition: 'transform 0.15s',
              '&:active': { transform: 'scale(1.3)' },
            }}
          >
            {isLiked ? <HeartFilledIcon fontSize="small" /> : <HeartIcon fontSize="small" />}
          </IconButton>
          <Typography variant="body2" color="text.secondary" ml={0.5} minWidth={20}>
            {likes.length}
          </Typography>
        </Box>

        {/* Comment toggle button */}
        <Box display="flex" alignItems="center" ml={1}>
          <IconButton
            size="small"
            onClick={() => setShowComments((prev) => !prev)}
            sx={{ color: '#aaa' }}
          >
            <CommentIcon fontSize="small" />
          </IconButton>
          <Typography variant="body2" color="text.secondary" ml={0.5} minWidth={20}>
            {comments.length}
          </Typography>
        </Box>

        <Box flex={1} />

        {/* Expand/collapse comments */}
        {comments.length > 0 && (
          <Button
            size="small"
            endIcon={showComments ? <CollapseIcon /> : <ExpandIcon />}
            onClick={() => setShowComments((prev) => !prev)}
            sx={{ color: 'text.secondary', fontSize: '0.75rem' }}
          >
            {showComments ? 'Hide' : `View ${comments.length}`}
          </Button>
        )}
      </CardActions>

      {/* Comment input */}
      <Box
        component="form"
        onSubmit={handleAddComment}
        display="flex"
        alignItems="center"
        gap={1}
        px={2}
        pb={1.5}
        pt={0.5}
      >
        <Avatar
          sx={{ width: 28, height: 28, fontSize: 12, bgcolor: '#1A73E8', fontWeight: 700 }}
        >
          {user?.username[0].toUpperCase()}
        </Avatar>
        <TextField
          fullWidth
          size="small"
          placeholder="Write a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 20,
              fontSize: '0.85rem',
              bgcolor: '#f5f5f0',
            },
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) handleAddComment(e);
          }}
        />
        <IconButton
          type="submit"
          size="small"
          disabled={!commentText.trim() || loadingComment}
          sx={{
            bgcolor: '#D4A017',
            color: '#fff',
            '&:hover': { bgcolor: '#B8860B' },
            '&.Mui-disabled': { bgcolor: '#eee', color: '#ccc' },
          }}
        >
          <SendIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Comments list */}
      <Collapse in={showComments} timeout="auto">
        {comments.length > 0 && (
          <>
            <Divider sx={{ mx: 2 }} />
            <Box px={2} py={1}>
              {comments.map((comment) => (
                <Box
                  key={comment._id}
                  display="flex"
                  alignItems="flex-start"
                  gap={1}
                  py={0.75}
                >
                  <Avatar sx={{ width: 26, height: 26, fontSize: 11, bgcolor: '#555' }}>
                    {comment.username[0].toUpperCase()}
                  </Avatar>
                  <Box
                    flex={1}
                    bgcolor="#f5f5f0"
                    borderRadius={2}
                    px={1.5}
                    py={0.75}
                  >
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="caption" fontWeight={700}>
                        {comment.username}
                      </Typography>
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <Typography variant="caption" color="text.secondary">
                          {timeAgo(comment.createdAt)}
                        </Typography>
                        {user && comment.user === user._id && (
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteComment(comment._id)}
                            sx={{
                              p: 0,
                              color: '#ccc',
                              '&:hover': { color: '#E53935' },
                            }}
                          >
                            <DeleteIcon sx={{ fontSize: 14 }} />
                          </IconButton>
                        )}
                      </Box>
                    </Box>
                    <Typography variant="caption" display="block" mt={0.25}>
                      {comment.text}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        )}
      </Collapse>
    </Card>
  );
};

export default PostCard;
