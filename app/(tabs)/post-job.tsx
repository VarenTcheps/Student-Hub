import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { services } from '../../services/api';
import { useTheme } from '../../hooks/useTheme';
import { Button, Input, BottomSheet, Card } from '../../components/ui';
import { CATEGORIES } from '../../constants/categories';
import { Layout } from '../../constants/layout';
import { JobCategory, EmployerType } from '../../types';

const postJobSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(100),
  description: z.string().min(20, 'Please provide a detailed description').max(2000),
  category: z.string().min(1, 'Please select a category'),
  location: z.string().min(3, 'Please enter a location'),
  budget: z.coerce.number().min(1, 'Please enter a budget').positive(),
  budgetType: z.enum(['fixed', 'hourly']),
  date: z.string().min(1, 'Please select a date'),
  startTime: z.string().min(1, 'Please select a start time'),
  endTime: z.string().min(1, 'Please select an end time'),
  employerType: z.enum(['household', 'company']),
  requirements: z.string().optional(),
  skills: z.string().optional(),
});

type PostJobFormData = z.infer<typeof postJobSchema>;

export default function PostJobScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors, isDark } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { control, handleSubmit, formState: { errors }, watch, setValue } = useForm<PostJobFormData>({
    resolver: zodResolver(postJobSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      location: '',
      budget: 0,
      budgetType: 'fixed',
      date: new Date().toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '17:00',
      employerType: 'household',
      requirements: '',
      skills: '',
    },
  });

  const selectedCategory = watch('category');
  const selectedBudgetType = watch('budgetType');
  const selectedEmployerType = watch('employerType');

  const onSubmit = async (data: PostJobFormData) => {
    setIsSubmitting(true);
    try {
      await services.jobs.createJob({
        ...data,
        images: [],
        requirements: data.requirements || '',
        skills: data.skills || '',
      } as any);
      setIsSuccess(true);
    } catch (err) {
      console.error('Failed to post job:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <View style={[styles.successContainer, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <Ionicons name="checkmark-circle" size={80} color={colors.success} />
        <Text style={[styles.successTitle, { color: colors.text }]}>Job Posted!</Text>
        <Text style={[styles.successText, { color: colors.textSecondary }]}>
          Your job is now live and visible to students.
        </Text>
        <Button title="Back to Home" onPress={() => router.back()} variant="primary" style={{ marginTop: 24 }} />
        <Button title="Post Another" onPress={() => setIsSuccess(false)} variant="outline" style={{ marginTop: 12 }} />
      </View>
    );
  }

  const categoryLabel = CATEGORIES.find(c => c.name.toLowerCase() === selectedCategory)?.name || 'Select Category';

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Post a Job</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Job Details</Text>

          <Controller
            name="title"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Job Title" placeholder="e.g., House Cleaner Needed" value={value} onChangeText={onChange} error={errors.title?.message} />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Description" placeholder="Describe the job in detail..." value={value} onChangeText={onChange} multiline numberOfLines={4} error={errors.description?.message} />
            )}
          />

          <TouchableOpacity onPress={() => setShowCategoryPicker(true)} style={[styles.picker, { backgroundColor: colors.surfaceSecondary, borderColor: errors.category ? colors.error : colors.border }]}>
            <Text style={[styles.pickerLabel, { color: colors.textSecondary }]}>Category</Text>
            <View style={styles.pickerValue}>
              <Text style={[styles.pickerText, { color: selectedCategory ? colors.text : colors.textTertiary }]}>{categoryLabel}</Text>
              <Ionicons name="chevron-down" size={20} color={colors.textSecondary} />
            </View>
            {errors.category && <Text style={[styles.errorText, { color: colors.error }]}>{errors.category.message}</Text>}
          </TouchableOpacity>

          <Controller
            name="location"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Location" placeholder="e.g., San Francisco, CA" value={value} onChangeText={onChange} error={errors.location?.message} icon="location-outline" />
            )}
          />
        </Card>

        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Budget & Schedule</Text>

          <View style={styles.row}>
            <Controller
              name="budget"
              control={control}
              render={({ field: { onChange, value } }) => (
                <View style={{ flex: 1 }}>
                  <Input label="Budget ($)" placeholder="0" value={value ? String(value) : ''} onChangeText={onChange} keyboardType="numeric" error={errors.budget?.message} />
                </View>
              )}
            />
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Type</Text>
              <View style={styles.toggleRow}>
                <TouchableOpacity
                  style={[styles.toggle, selectedBudgetType === 'fixed' && { backgroundColor: colors.primary }]}
                  onPress={() => setValue('budgetType', 'fixed')}
                >
                  <Text style={[styles.toggleText, { color: selectedBudgetType === 'fixed' ? '#FFF' : colors.textSecondary }]}>Fixed</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.toggle, selectedBudgetType === 'hourly' && { backgroundColor: colors.secondary }]}
                  onPress={() => setValue('budgetType', 'hourly')}
                >
                  <Text style={[styles.toggleText, { color: selectedBudgetType === 'hourly' ? '#FFF' : colors.textSecondary }]}>Hourly</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <Controller
            name="date"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Date" placeholder="YYYY-MM-DD" value={value} onChangeText={onChange} error={errors.date?.message} />
            )}
          />

          <View style={styles.row}>
            <Controller
              name="startTime"
              control={control}
              render={({ field: { onChange, value } }) => (
                <View style={{ flex: 1 }}>
                  <Input label="Start Time" placeholder="09:00" value={value} onChangeText={onChange} error={errors.startTime?.message} />
                </View>
              )}
            />
            <View style={{ width: 12 }} />
            <Controller
              name="endTime"
              control={control}
              render={({ field: { onChange, value } }) => (
                <View style={{ flex: 1 }}>
                  <Input label="End Time" placeholder="17:00" value={value} onChangeText={onChange} error={errors.endTime?.message} />
                </View>
              )}
            />
          </View>
        </Card>

        <Card style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Employer Type</Text>
          <View style={styles.employerRow}>
            <TouchableOpacity
              style={[styles.employerCard, { borderColor: selectedEmployerType === 'household' ? colors.primary : colors.border, backgroundColor: selectedEmployerType === 'household' ? colors.primaryLight : colors.surfaceSecondary }]}
              onPress={() => setValue('employerType', 'household')}
            >
              <Ionicons name="home" size={32} color={selectedEmployerType === 'household' ? colors.primary : colors.textSecondary} />
              <Text style={[styles.employerLabel, { color: selectedEmployerType === 'household' ? colors.primary : colors.text }]}>Household</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.employerCard, { borderColor: selectedEmployerType === 'company' ? colors.secondary : colors.border, backgroundColor: selectedEmployerType === 'company' ? colors.secondaryLight : colors.surfaceSecondary }]}
              onPress={() => setValue('employerType', 'company')}
            >
              <Ionicons name="business" size={32} color={selectedEmployerType === 'company' ? colors.secondary : colors.textSecondary} />
              <Text style={[styles.employerLabel, { color: selectedEmployerType === 'company' ? colors.secondary : colors.text }]}>Company</Text>
            </TouchableOpacity>
          </View>

          <Controller
            name="requirements"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Requirements (optional)" placeholder="e.g., Must have driver's license" value={value || ''} onChangeText={onChange} multiline />
            )}
          />

          <Controller
            name="skills"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Input label="Required Skills (optional)" placeholder="e.g., Cleaning, Organization" value={value || ''} onChangeText={onChange} />
            )}
          />
        </Card>

        <View style={{ paddingHorizontal: 16, marginTop: 16, marginBottom: 40 }}>
          <Button
            title="Post Job"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            fullWidth
            size="lg"
          />
        </View>
      </ScrollView>

      <BottomSheet
        visible={showCategoryPicker}
        onClose={() => setShowCategoryPicker(false)}
        title="Select Category"
      >
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryOption, { borderBottomColor: colors.border }]}
            onPress={() => { setValue('category', cat.name.toLowerCase()); setShowCategoryPicker(false); }}
          >
            <View style={[styles.catIcon, { backgroundColor: cat.color + '20' }]}>
              <Ionicons name={cat.icon as any} size={22} color={cat.color} />
            </View>
            <Text style={[styles.catName, { color: colors.text }]}>{cat.name}</Text>
            {selectedCategory === cat.name.toLowerCase() && (
              <Ionicons name="checkmark" size={22} color={colors.primary} />
            )}
          </TouchableOpacity>
        ))}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  form: { paddingBottom: 40 },
  section: { marginHorizontal: 16, marginTop: 12, padding: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'flex-end' },
  fieldLabel: { fontSize: 13, fontWeight: '600', marginBottom: 6, marginLeft: 4 },
  toggleRow: { flexDirection: 'row', gap: 8 },
  toggle: { flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center', backgroundColor: '#F1F5F9' },
  toggleText: { fontSize: 14, fontWeight: '600' },
  picker: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 12 },
  pickerLabel: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  pickerValue: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pickerText: { fontSize: 16 },
  errorText: { fontSize: 12, marginTop: 4 },
  employerRow: { flexDirection: 'row', gap: 12, marginBottom: 16 },
  employerCard: { flex: 1, borderRadius: 16, borderWidth: 2, padding: 20, alignItems: 'center', gap: 8 },
  employerLabel: { fontSize: 15, fontWeight: '600' },
  successContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  successTitle: { fontSize: 24, fontWeight: '700', marginTop: 16 },
  successText: { fontSize: 15, textAlign: 'center', marginTop: 8, lineHeight: 22 },
  categoryOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 0.5 },
  catIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  catName: { fontSize: 16, fontWeight: '500', marginLeft: 12, flex: 1 },
});
