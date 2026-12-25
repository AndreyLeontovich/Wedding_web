
'use client';
import { packages } from '../data/packages';
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export const packageIds = [
  'justLove',
  'loveStory',
  'dreamWedding',
] as const;

export type PackageId = typeof packageIds[number];

export type BookingData = {
  package: PackageId | 'undecided' | '';
  photographyType: string;
  duration: string;
  weddingDate: string;
  city: string;
  location: string;
  wishes: string;
  name: string;
  contactMethod: string;
  contactValue: string;
  preferredDate: string;
  preferredTime: string;
  timezone: string;
  alternativeMethod: string;
  alternativeContact: string;
};

const initialBooking: BookingData = {
  package: '',
  photographyType: '',
  duration: '',
  weddingDate: '',
  city: '',
  location: '',
  wishes: '',
  name: '',
  contactMethod: 'whatsapp',
  contactValue: '',
  preferredDate: '',
  preferredTime: '',
  timezone: '',
  alternativeMethod: '',
  alternativeContact: '',
};

type BookingContextType = {
  booking: BookingData;

  updateField: <K extends keyof BookingData>(
    key: K,
    value: BookingData[K]
  ) => void;

  resetBooking: () => void;
};

function getPackageDuration(packageId: string): string {
  const selectedPackage = packages.find(
    (item) => item.id === packageId
  );

  return selectedPackage
    ? String(selectedPackage.hours)
    : '';
}

type BookingProviderProps = {
  children: ReactNode;
  initialPackage?: PackageId | '';
};

export const BookingContext =
  createContext<BookingContextType | null>(null);

export function BookingProvider({
  children,
  initialPackage = '',
}: BookingProviderProps) {
  const [booking, setBooking] = useState<BookingData>({
    ...initialBooking,
    package: initialPackage,
    duration: getPackageDuration(initialPackage),
  });

  function updateField<K extends keyof BookingData>(
    key: K,
    value: BookingData[K]
  ) {
    setBooking((prev) => {
      const next = {
        ...prev,
        [key]: value,
      };
  
      if (key === 'package') {
        next.duration = getPackageDuration(next.package);
      }
  
      return next;
    });
  }

  const resetBooking = () => {
    setBooking({ ...initialBooking });
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateField,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      'useBooking must be used within BookingProvider'
    );
  }

  return context;
}
