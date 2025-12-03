import {defineField, defineType} from 'sanity';

export default defineType({
    name: 'exercise',
    title: 'Exercise',
    type: 'document',
    icon: () => '💪',
    description: 'An individual exercise with instructions, difficulty level, media, and status.',
    fields: [
        defineField({
            name: 'name',
            title: 'Exercise Name',
            description: 'The name of the exercise that will be displayed to users.',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'description',
            title: 'Description',
            description: 'A detailed description explaining how to perform the exercise.',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'difficulty',
            title: 'Difficulty',
            description: 'The difficulty level of the exercise to help users choose appropriate workouts.',
            type: 'string',
            options: {
                list: [
                    {title: 'Beginner', value: 'beginner'},
                    {title: 'Intermediate', value: 'intermediate'},
                    {title: 'Advanced', value: 'advanced'},
                ],
                layout: 'radio',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'image',
            title: 'Image',
            description: 'An image demonstrating or representing this exercise.',
            type: 'image',
            fields: [
                defineField({
                    name: 'alt',
                    type: 'string',
                    title: 'Alt Text',
                    description:
                        "Describe what's in the image for screen readers and better SEO.",
                }),
            ],
        }),
        defineField({
            name: 'videoUrl',
            title: 'Video URL',
            description: 'A link to a video demonstrating the exercise (e.g. YouTube or hosted video).',
            type: 'string',
        }),
        defineField({
            name: 'isActive',
            title: 'Is Active?',
            description: 'Toggle whether this exercise is available or should be hidden.',
            type: 'boolean',
            initialValue: true,
        }),
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'difficulty',
            media: 'image'
        }
    }
});