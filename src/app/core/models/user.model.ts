/**
 * User Models (Client, Employee, Admin)
 */

import { BaseEntity, Status, Address } from './common.model';
import { Role } from './role.model';

// Base user interface
export interface User extends BaseEntity {
  email: string;
  mobile: string;
  name: string;
  avatar?: string;
  role: Role;
  status: Status;
  lastLoginAt?: Date;
}

// Client-specific interface
export interface Client extends User {
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: Address;
  panNumber?: string;
  aadhaarNumber?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  kycRejectionReason?: string;
  occupation?: string;
  annualIncome?: string;
  bankDetails?: BankDetails[];
  nominees?: Nominee[];

  // Portfolio information
  goldGrams?: number;
  silverGrams?: number;
  totalInvestment?: number;
  currentValue?: number;
  profitLoss?: number;
  profitLossPercentage?: number;

  // Membership
  memberSince?: Date;
  loyaltyPoints?: number;
}

// Employee interface
export interface Employee extends User {
  employeeId: string;
  department?: string;
  designation?: string;
  joiningDate?: Date;
  reportingTo?: string; // Manager ID
  phone?: string;
  address?: Address;
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
}

// Admin interface
export interface Admin extends User {
  adminId: string;
  department?: string;
  permissions?: string[]; // Additional custom permissions
  canManageRoles?: boolean;
  canManageAdmins?: boolean;
}

// Bank details
export interface BankDetails {
  id: string;
  accountNumber: string;
  accountHolderName: string;
  bankName: string;
  ifscCode: string;
  branch: string;
  accountType: 'savings' | 'current';
  isPrimary: boolean;
}

// Nominee
export interface Nominee {
  id: string;
  name: string;
  relationship: string;
  dateOfBirth: string;
  phone?: string;
  address?: string;
  allocationPercentage: number;
}

// User creation DTOs
export interface CreateClientDto {
  email: string;
  mobile: string;
  name: string;
  password?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: Address;
  panNumber?: string;
  aadhaarNumber?: string;
}

export interface CreateEmployeeDto {
  email: string;
  mobile: string;
  name: string;
  password?: string;
  employeeId: string;
  department?: string;
  designation?: string;
  joiningDate?: Date;
  reportingTo?: string;
  roleId: string;
}

export interface CreateAdminDto {
  email: string;
  mobile: string;
  name: string;
  password?: string;
  adminId: string;
  department?: string;
  roleId: string;
  canManageRoles?: boolean;
  canManageAdmins?: boolean;
}

// User update DTOs
export interface UpdateClientDto {
  name?: string;
  email?: string;
  mobile?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  address?: Address;
  occupation?: string;
  annualIncome?: string;
  status?: Status;
  kycStatus?: 'pending' | 'verified' | 'rejected';
  kycRejectionReason?: string;
}

export interface UpdateEmployeeDto {
  name?: string;
  email?: string;
  mobile?: string;
  department?: string;
  designation?: string;
  reportingTo?: string;
  roleId?: string;
  status?: Status;
}

export interface UpdateAdminDto {
  name?: string;
  email?: string;
  mobile?: string;
  department?: string;
  roleId?: string;
  status?: Status;
  canManageRoles?: boolean;
  canManageAdmins?: boolean;
}

// User profile (extended user with additional info)
export interface UserProfile extends User {
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: Address;
  // Additional fields based on role
  [key: string]: any;
}
