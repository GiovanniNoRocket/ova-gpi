import type { CollectionConfig } from 'payload'

import { generateBlockKey } from '../lib/block-keys'
import type { BlockType } from '../types/content-blocks'

const blockTypes: BlockType[] = [
  'TEXT',
  'VIDEO',
  'QUIZ',
  'SCENARIO',
  'CHECKPOINT',
  'CLASSIFICATION',
  'SURVEY',
  'PROJECT_STEP',
  'AI_PROMPT_LAB',
  'MINIGAME',
  'EXAM',
]

const blockTypeOptions = blockTypes.map((value) => ({
  label: value.charAt(0) + value.slice(1).toLowerCase().replace('_', ' '),
  value,
}))

export const Blocks: CollectionConfig = {
  slug: 'blocks',
  admin: {
    useAsTitle: 'type',
    defaultColumns: ['type', 'order', 'module', 'updatedAt'],
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description:
          'Identificador permanente del bloque. Se genera automáticamente y conserva el progreso de los estudiantes.',
      },
      hooks: {
        beforeValidate: [({ value }) => (typeof value === 'string' && value ? value : generateBlockKey())],
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: blockTypeOptions,
    },
    {
      name: 'blockData',
      type: 'json',
      required: true,
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'module',
      type: 'relationship',
      relationTo: 'modules',
      required: true,
      index: true,
    },
  ],
}
