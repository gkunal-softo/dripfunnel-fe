import {PageLink} from '../../template/core/models/_heading'

export const hoursOptions = [
  {
    id: '0',
    name: '00:00',
    value: '0',
  },
  {
    id: '1',
    name: '01:00',
    value: '1',
  },
  {
    id: '2',
    name: '02:00',
    value: '2',
  },
  {
    id: '3',
    name: '03:00',
    value: '3',
  },
  {
    id: '4',
    name: '04:00',
    value: '4',
  },
  {
    id: '5',
    name: '05:00',
    value: '5',
  },
  {
    id: '6',
    name: '06:00',
    value: '6',
  },
  {
    id: '7',
    name: '07:00',
    value: '7',
  },
  {
    id: '8',
    name: '08:00',
    value: '8',
  },
  {
    id: '9',
    name: '09:00',
    value: '9',
  },
  {
    id: '10',
    name: '10:00',
    value: '10',
  },
  {
    id: '11',
    name: '11:00',
    value: '11',
  },
  {
    id: '12',
    name: '12:00',
    value: '12',
  },
  {
    id: '13',
    name: '13:00',
    value: '13',
  },
  {
    id: '14',
    name: '14:00',
    value: '14',
  },
  {
    id: '15',
    name: '15:00',
    value: '15',
  },
  {
    id: '16',
    name: '16:00',
    value: '16',
  },
  {
    id: '17',
    name: '17:00',
    value: '17',
  },
  {
    id: '18',
    name: '18:00',
    value: '18',
  },
  {
    id: '19',
    name: '19:00',
    value: '19',
  },
  {
    id: '20',
    name: '20:00',
    value: '20',
  },
  {
    id: '21',
    name: '21:00',
    value: '21',
  },
  {
    id: '22',
    name: '22:00',
    value: '22',
  },
  {
    id: '23',
    name: '23:00',
    value: '23',
  },
]

export const templateType = {
  USER: 'USER',
  SYSTEM: 'SYSTEM',
}

export const templateStatus = {
  COMPLETE: 'COMPLETE',
  INCOMPLETE: 'INCOMPLETE',
}

export const campaignStatus = {
  ACTIVE: 'ACTIVE',
  DRAFT: 'DRAFT',
  INACTIVE: 'INACTIVE',
}

export const campaignBreadcrumbs: Array<PageLink> = [
  {
    title: 'Home',
    path: '/',
    isSeparator: false,
    isActive: false,
  },
  {
    title: 'Campaign',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

export const subscriptionError = {
  CANCELLED_SUBSCRIPTION: 'Subscription is cancelled. Please renew your subscription',
}
