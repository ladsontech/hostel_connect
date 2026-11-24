'use client';

import React from 'react';
import Link from 'next/link';
import { Hostel, RoomType } from '@/types';
import { formatPropertyCardTitle, formatUGX, pickRoomCardPhoto } from '@/lib/utils';
import FaIcon from './FaIcon';

interface HostelCardProps {
  hostel: Hostel;
  room?: RoomType;
  roomIndex?: number;
  isShortlisted?: boolean;
  onToggleShortlist?: (hostel: Hostel) => void;
  isComparing?: boolean;
  onToggleCompare?: (hostel: Hostel) => void;
  onContactClick?: (hostel: Hostel) => void;
}

export default function HostelCard({
  hostel,
  room,
  roomIndex = 0,
  isShortlisted = false,
  onToggleShortlist,
}: HostelCardProps) {
  const rents = hostel.rooms.map(r => r.rentUgx);
  const rent = room ? room.rentUgx : (rents.length ? Math.min(...rents) : 0);
  const detailHref = room ? `/hostels/${hostel.id}?room=${encodeURIComponent(room.id)}` : `/hostels/${hostel.id}`;
  const coverPhoto = pickRoomCardPhoto(hostel.photos, room, roomIndex);
  const cardTitle = formatPropertyCardTitle(hostel, room);

  return (
    <Link
      href={detailHref}
      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md hover:border-[#0f3a98] transition-all flex flex-col font-sans w-[250px] sm:w-[270px] h-[290px] shrink-0 snap-start select-none"
    >
      {/* Image Container: 180px height gives extra vertical breathing room for bigger text in 290px card */}
      <div className="relative w-full h-[180px] bg-slate-100 overflow-hidden shrink-0">
        {coverPhoto ? (
          <img
            src={coverPhoto.url}
            alt={cardTitle}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
            No Photo Available
          </div>
        )}

        {/* Pill Badge on Top-Left (Brand new / Custodian Verified) */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
          {hostel.status === 'claimed' ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#0f3a98] text-white shadow-xs">
              <FaIcon icon="fa-solid fa-shield-halved" className="text-[10px] text-[#ffbe00]" />
              <span>Custodian</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#7c3aed] text-white shadow-xs">
              <FaIcon icon="fa-solid fa-bolt" className="text-[10px] text-[#ffbe00]" />
              <span>Brand new</span>
            </span>
          )}
        </div>

        {/* Shortlist Heart Action on Top-Right */}
        {onToggleShortlist && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleShortlist(hostel);
            }}
            title={isShortlisted ? 'Remove from saved' : 'Save room'}
            className={`absolute top-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition shadow-sm ${
              isShortlisted
                ? 'bg-rose-600 text-white'
                : 'bg-white/90 hover:bg-white text-slate-600 hover:text-rose-600'
            }`}
          >
            <FaIcon
              icon={isShortlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}
              className="text-xs"
            />
          </button>
        )}
      </div>

      {/* Card Body - Prominent & Visible Typography */}
      <div className="px-3.5 py-3 flex-1 flex flex-col justify-between min-h-0">
        {/* Title of property with its location */}
        <h3 className="font-bold text-slate-900 text-[14px] sm:text-[15px] group-hover:text-[#0f3a98] transition line-clamp-2 leading-snug tracking-tight">
          {cardTitle}
        </h3>

        {/* Price and / Per Semester on the EXACT same line - Bigger & More Visible */}
        <div className="flex items-baseline gap-1.5 pt-1 text-slate-900 flex-nowrap">
          <span className="text-[15px] sm:text-base font-extrabold text-[#0f3a98] whitespace-nowrap tracking-tight">
            {formatUGX(rent)}
          </span>
          <span className="text-xs sm:text-[13px] text-slate-500 font-medium whitespace-nowrap">
            / Per Semester
          </span>
        </div>
      </div>
    </Link>
  );
}
