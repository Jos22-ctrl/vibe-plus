import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { stories } from '@social/supabase-client';
import { Camera, Image as ImageIcon, X } from 'lucide-react';

export function CreateStoryScreen() {
  const navigation = useNavigation<any>();
  const [caption, setCaption] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSelectImage = () => {
    // In a real app, this would open the camera or image picker
    alert('Seleccionar imagen del galería o cámara');
  };

  const handleSubmit = async () => {
    if (!selectedImage) {
      alert('Selecciona una imagen para tu story');
      return;
    }
    setIsSubmitting(true);
    try {
      // In a real app, you would upload the image file
      await stories.create({
        media: new File([], 'photo.jpg'),
        media_type: 'image',
        caption,
      });
      alert('Story publicada');
      navigation.goBack();
    } catch {
      alert('Error al publicar la story');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Crear Story</Text>
      </View>

      <View style={styles.content}>
        {selectedImage ? (
          <View style={styles.imagePreview}>
            <Image source={{ uri: selectedImage }} style={styles.image} />
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => setSelectedImage(null)}
            >
              <X size={24} color="white" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.uploadArea} onPress={handleSelectImage}>
            <Camera size={48} color="#9ca3af" />
            <Text style={styles.uploadText}>Toca para seleccionar imagen</Text>
          </TouchableOpacity>
        )}

        <TextInput
          style={styles.captionInput}
          placeholder="Añade una descripción..."
          value={caption}
          onChangeText={setCaption}
          multiline
          maxLength={150}
        />

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.galleryButton}
            onPress={handleSelectImage}
          >
            <ImageIcon size={24} color="#3b82f6" />
            <Text style={styles.galleryButtonText}>Galería</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.publishButton, (!selectedImage || isSubmitting) && styles.publishButtonDisabled]}
          onPress={handleSubmit}
          disabled={!selectedImage || isSubmitting}
        >
          <Text style={styles.publishButtonText}>
            {isSubmitting ? 'Publicando...' : 'Publicar Story'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  uploadArea: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#d1d5db',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  uploadText: {
    color: '#6b7280',
    fontSize: 16,
  },
  imagePreview: {
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  galleryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  galleryButtonText: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  publishButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 'auto',
  },
  publishButtonDisabled: {
    opacity: 0.5,
  },
  publishButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
