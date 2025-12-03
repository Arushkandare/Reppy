import {defineType, defineField} from 'sanity';

export default defineType({
  name: 'workout',
  title: 'Workout',
  type: 'document',
  icon: () => '💥',
  description: 'A workout session performed by a user containing exercises, reps, and weights.',
  fields: [
    defineField({
      name: 'userId',
      title: 'User ID',
      description: "The user's Clerk ID.",
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'The date of the workout.',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration (seconds)',
      description: 'Total duration of the workout in seconds.',
      type: 'number',
      validation: (Rule) => Rule.min(0),
    }),
    defineField({
      name: 'exercises',
      title: 'Exercises',
      description: 'List of exercises performed with details.',
      type: 'array',
      of: [
        defineField({
          name: 'exerciseItem',
          title: 'Exercise Item',
          type: 'object',
          fields: [
            defineField({
              name: 'exercise',
              title: 'Exercise',
              type: 'reference',
              to: [{type: 'exercise'}],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'reps',
              title: 'Reps',
              type: 'number',
              validation: (Rule) => Rule.min(1),
            }),
            defineField({
              name: 'weight',
              title: 'Weight',
              type: 'number',
              validation: (Rule) => Rule.min(0),
            }),
            defineField({
              name: 'weightUnit',
              title: 'Weight Unit',
              type: 'string',
              options: {
                list: [
                  {title: 'Kilograms (kg)', value: 'kg'},
                  {title: 'Pounds (lbs)', value: 'lbs'},
                ],
                layout: 'radio',
              },
            }),
          ],
          preview: {
            select: {
              title: 'exercise.name',
              reps: 'reps',
              weight: 'weight',
              unit: 'weightUnit',
            },
            prepare({title, reps, weight, unit}) {
              return {
                title: title || 'Unnamed Exercise',
                subtitle: `Reps: ${reps || '-'} | Weight: ${weight || '-'} ${unit || ''}`,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      date: 'date',
      duration: 'duration',
      exercises: 'exercises',
    },
    prepare({date, duration, exercises}) {
      const count = exercises?.length || 0;
      const formattedDate = date
        ? new Date(date).toLocaleDateString()
        : 'No Date';
      const durationMin = duration ? Math.round(duration / 60) : 0;

      return {
        title: `Workout on ${formattedDate}`,
        subtitle: `${count} exercise(s) • ${durationMin} min`,
      };
    },
  },
});