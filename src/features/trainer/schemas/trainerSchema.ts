import { z } from 'zod';
import ubigeo from '../data/peruUbigeo.json';

export const trainerSchema = z.object({
  fullName: z
    .string({ error: 'Enter your full name.' })
    .trim()
    .min(1, 'Enter your full name.')
    .max(60, 'Your name cannot exceed 60 characters.'),
  age: z
    .string({ error: 'Enter your age.' })
    .min(1, 'Enter your age.')
    .regex(/^\d+$/, 'Your age must be a whole number.')
    .refine((value) => Number(value) >= 18, 'You must be at least 18 years old.')
    .refine((value) => Number(value) <= 99, 'Your age cannot exceed 99 years.'),
  email: z
    .string({ error: 'Enter your email address.' })
    .trim()
    .min(1, 'Enter your email address.')
    .pipe(z.email({ pattern: z.regexes.html5Email, error: 'Enter a valid email address.' })),
  department: z.string().refine(
    (value) => ubigeo.departments.some((department) => department.code === value),
    'Select a department.',
  ),
  province: z.string().refine(
    (value) => ubigeo.provinces.some((province) => province.code === value),
    'Select a province.',
  ),
  district: z.string().refine(
    (value) => ubigeo.districts.some((district) => district.code === value),
    'Select a district.',
  ),
  favoriteType: z.string({ error: 'Select your favorite type.' }).trim().min(1, 'Select your favorite type.'),
}).superRefine((values, ctx) => {
  const province = ubigeo.provinces.find((item) => item.code === values.province);
  const district = ubigeo.districts.find((item) => item.code === values.district);

  if (province && province.departmentCode !== values.department) {
    ctx.addIssue({ code: 'custom', path: ['province'], message: 'Select a province in the chosen department.' });
  }
  if (district && district.provinceCode !== values.province) {
    ctx.addIssue({ code: 'custom', path: ['district'], message: 'Select a district in the chosen province.' });
  }
});
