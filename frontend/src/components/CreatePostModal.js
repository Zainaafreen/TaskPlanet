import React, { useState, useRef } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Close as CloseIcon,
  Image as ImageIcon,
  Send as SendIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { createPost } from '../api/posts';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const CreatePostModal = ({ open, onClose, onPostCreated }) => {
  const { user } = useAuth();
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be under 5MB');
      return;
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      toast.warning('Please add some text or an image');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      if (text.trim()) formData.append('text', text.trim());
      if (image) formData.append('image', image);

      const newPost = await createPost(formData);
      toast.success('Post shared! 🎉');
      onPostCreated(newPost);
      handleClose();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create post';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setText('');
    removeImage();
    onClose();
  };

  const charCount = text.length;
  const maxChars = 1000;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
        },
      }}
    >
      {/* Header */}
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 1,
          borderBottom: '1px solid rgba(0,0,0,0.08)',
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          ✍️ Create Post
        </Typography>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 2 }}>
        {/* User info */}
        <Box display="flex" alignItems="center" gap={1.5} mb={2}>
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
            }}
          >
            {user?.username[0].toUpperCase()}
          </Box>
          <Box>
            <Typography variant="subtitle2" fontWeight={700}>
              {user?.username}
            </Typography>
            <Chip
              label="Public"
              size="small"
              sx={{ height: 18, fontSize: '0.65rem', bgcolor: '#f0f0e8' }}
            />
          </Box>
        </Box>

        {/* Text input */}
        <TextField
          fullWidth
          multiline
          minRows={3}
          maxRows={8}
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, maxChars))}
          variant="outlined"
          sx={{
            mb: 2,
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
              fontSize: '0.95rem',
            },
          }}
        />

        {/* Character count */}
        <Typography
          variant="caption"
          color={charCount > maxChars * 0.9 ? 'error' : 'text.secondary'}
          display="block"
          textAlign="right"
          mt={-1.5}
          mb={1.5}
        >
          {charCount}/{maxChars}
        </Typography>

        {/* Image preview */}
        {imagePreview && (
          <Box position="relative" mb={2}>
            <img
              src={imagePreview}
              alt="Preview"
              style={{
                width: '100%',
                maxHeight: 300,
                objectFit: 'contain',
                borderRadius: 8,
                border: '1px solid rgba(0,0,0,0.1)',
                backgroundColor: '#f9f9f7',
              }}
            />
            <IconButton
              onClick={removeImage}
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'rgba(0,0,0,0.6)',
                color: '#fff',
                '&:hover': { bgcolor: 'rgba(229,57,53,0.8)' },
              }}
            >
              <CancelIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleImageChange}
        />

        {/* Add image button */}
        <Button
          startIcon={<ImageIcon />}
          onClick={() => fileInputRef.current?.click()}
          variant="outlined"
          size="small"
          sx={{
            borderColor: '#D4A017',
            color: '#D4A017',
            '&:hover': { borderColor: '#B8860B', bgcolor: 'rgba(212,160,23,0.05)' },
          }}
        >
          {image ? 'Change Image' : 'Add Image'}
        </Button>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, pt: 1, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
        <Button onClick={handleClose} color="inherit" disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || (!text.trim() && !image)}
          endIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SendIcon />}
          sx={{ px: 3 }}
        >
          {loading ? 'Posting...' : 'Post'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreatePostModal;
