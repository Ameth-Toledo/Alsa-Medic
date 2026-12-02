/*
 * Kaláshnikov, la mascota del asistente. Está dibujado en SVG para verse nítido
 * a cualquier tamaño y animarse por partes (ver kalashnikov.css).
 */
import { useId } from "react";
import "../styles/kalashnikov.css";
import type { EyeProps } from "../models/eye-props";
import type { KalashnikovProps } from "../models/kalashnikov-props";

const LINE = "#8a3d0c";

function Eye({ x, id }: EyeProps) {
	return (
		<g className="kal-eye">
			<ellipse cx={x} cy={108} rx={17} ry={19.5} fill="#fffdf8" stroke={LINE} strokeWidth="2.6" />
			<g className="kal-pupils">
				<circle cx={x} cy={110} r={14.2} fill={`url(#${id}iris)`} />
				<ellipse cx={x} cy={110} rx={7.6} ry={10.8} fill="#1c130c" />
				<circle cx={x - 5} cy={102} r={4.6} fill="#fff" />
				<circle cx={x + 5.5} cy={117} r={2.2} fill="#fff" opacity=".9" />
			</g>
			<path d={`M${x - 17} 101 Q${x} 84 ${x + 17} 101`} fill="none" stroke="#5c2807" strokeWidth="3.4" strokeLinecap="round" />
		</g>
	);
}

export default function Kalashnikov({
	mood = "idle",
	className = "",
}: KalashnikovProps) {
	// Varios dibujos en la misma página no deben compartir degradados.
	const id = `kal${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
	const url = (name: string) => `url(#${id}${name})`;

	return (
		<svg
			className={`kal kal-mood-${mood} ${className}`}
			viewBox="0 0 240 250"
			aria-hidden="true"
			focusable="false"
		>
  <defs>
    <radialGradient id={`${id}fur`} cx="42%" cy="30%" r="80%"><stop offset="0" stopColor="#ffc063"/><stop offset=".6" stopColor="#f7952f"/><stop offset="1" stopColor="#dc7015"/></radialGradient>
    <linearGradient id={`${id}body`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f59330"/><stop offset="1" stopColor="#d96d14"/></linearGradient>
    <radialGradient id={`${id}iris`} cx="50%" cy="68%" r="65%"><stop offset="0" stopColor="#ffe45c"/><stop offset=".55" stopColor="#d6a11c"/><stop offset="1" stopColor="#6d6a10"/></radialGradient>
    <linearGradient id={`${id}cream`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffaf0"/><stop offset="1" stopColor="#ffe9cc"/></linearGradient>
  </defs>

  <ellipse cx="120" cy="238" rx="78" ry="8" fill="#000" opacity=".14"/>

  <g className="kal-tail">
    <path d="M164 216 C206 230 232 210 226 184 C222 166 214 156 220 140" fill="none" stroke={LINE} strokeWidth="27" strokeLinecap="round"/>
    <path d="M164 216 C206 230 232 210 226 184 C222 166 214 156 220 140" fill="none" stroke="#f28c28" strokeWidth="22" strokeLinecap="round"/>
    <path d="M191 213 l3 17 M211 203 l14 12 M216 182 l19 -2 M208 163 l19 -7" stroke="#c4580c" strokeWidth="7" strokeLinecap="round"/>
    <path d="M218 152 C217 147 218 144 220 140" fill="none" stroke="#fff3e0" strokeWidth="22" strokeLinecap="round"/>
  </g>

  <g className="kal-breath">
    {/* cuerpo */}
    <path d="M70 232 C58 190 76 150 120 148 C164 150 182 190 170 232 Q120 244 70 232 Z" fill={url("body")} stroke={LINE} strokeWidth="3" strokeLinejoin="round"/>
    <path d="M73 193 q14 0 21 7 M70 209 q13 -1 20 5 M167 193 q-14 0 -21 7 M170 209 q-13 -1 -20 5" fill="none" stroke="#c4580c" strokeWidth="5.5" strokeLinecap="round"/>
    {/* pecho esponjoso */}
    <path d="M120 156 C146 158 154 182 146 204 l-8 -4 -4 13 -8 -6 -6 14 -6 -14 -8 6 -4 -13 -8 4 C86 182 94 158 120 156 Z" fill={url("cream")}/>
    {/* patas */}
    <g fill={url("cream")} stroke={LINE} strokeWidth="3" strokeLinejoin="round">
      <path d="M88 212 q-12 24 5 26 h15 q13 -2 8 -26 q-13 -9 -28 0 Z"/>
      <path d="M124 212 q-5 24 8 26 h15 q17 -2 5 -26 q-15 -9 -28 0 Z"/>
    </g>
    <path d="M97 238 v-9 M106 238 v-9 M134 238 v-9 M143 238 v-9" stroke={LINE} strokeWidth="2" strokeLinecap="round"/>

    {/* estetoscopio */}
    <path d="M82 160 C78 188 92 200 104 196 M158 160 C163 182 156 198 148 202" fill="none" stroke="#2b4f7e" strokeWidth="5" strokeLinecap="round"/>
    <circle cx="104" cy="197" r="5" fill="#c9d3e0" stroke="#2b4f7e" strokeWidth="2.4"/>
    <circle cx="147" cy="205" r="9.5" fill="#dfe6ef" stroke="#2b4f7e" strokeWidth="3"/>
    <circle cx="147" cy="205" r="4" fill="#9fb0c6"/>

    {/* orejas */}
    <g stroke={LINE} strokeWidth="3" strokeLinejoin="round">
      <path d="M56 86 C50 52 50 28 60 20 C74 22 92 38 104 54 Z" fill={url("fur")}/>
      <path className="kal-ear-r" d="M184 86 C190 52 190 28 180 20 C166 22 148 38 136 54 Z" fill={url("fur")}/>
    </g>
    <path d="M63 70 C61 50 60 38 64 33 C73 37 83 47 90 56 Z" fill="#ffa9a0"/>
    <path className="kal-ear-r" d="M177 70 C179 50 180 38 176 33 C167 37 157 47 150 56 Z" fill="#ffa9a0"/>
    <path d="M67 68 l7 -12 0 8 8 -9" fill="none" stroke="#fff3e0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
    <path className="kal-ear-r" d="M173 68 l-7 -12 0 8 -8 -9" fill="none" stroke="#fff3e0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>

    {/* cabeza con mechones en las mejillas */}
    <path d="M120 42 C168 42 196 72 196 108 C196 116 195 121 193 126 L205 132 L190 136 L199 147 L181 147 C168 163 146 170 120 170 C94 170 72 163 59 147 L41 147 L50 136 L35 132 L47 126 C45 121 44 116 44 108 C44 72 72 42 120 42 Z" fill={url("fur")} stroke={LINE} strokeWidth="3" strokeLinejoin="round"/>

    {/* rayas: la M de los atigrados */}
    <g fill="#c4580c">
      <path d="M120 44 q7 0 10 1 q-3 20 -10 31 q-7 -11 -10 -31 q3 -1 10 -1 Z"/>
      <path d="M98 47 q6 -2 9 -2 q0 16 3 27 q-10 -9 -12 -25 Z"/>
      <path d="M142 47 q-6 -2 -9 -2 q0 16 -3 27 q10 -9 12 -25 Z"/>
      <path d="M47 100 q14 0 24 8 q-14 -1 -25 1 Z M48 116 q12 -2 21 3 q-12 1 -19 5 Z"/>
      <path d="M193 100 q-14 0 -24 8 q14 -1 25 1 Z M192 116 q-12 -2 -21 3 q12 1 19 5 Z"/>
    </g>
    <ellipse cx="92" cy="68" rx="20" ry="10" fill="#ffd79a" opacity=".45" transform="rotate(-24 92 68)"/>

    {/* hocico */}
    <path d="M120 122 C130 112 160 118 158 138 C156 156 134 166 120 160 C106 166 84 156 82 138 C80 118 110 112 120 122 Z" fill={url("cream")}/>

    {/* ojos */}
    <g className="kal-open"><Eye x={88} id={id} />
      <Eye x={152} id={id} /></g>
    <g className="kal-happy" fill="none" stroke="#4a2006" strokeWidth="5.5" strokeLinecap="round">
      <path d="M73 112 Q88 92 103 112"/><path d="M137 112 Q152 92 167 112"/>
    </g>

    {/* mejillas, nariz y boca */}
    <ellipse cx="70" cy="133" rx="11" ry="7" fill="#ff7f6e" opacity=".42"/>
    <ellipse cx="170" cy="133" rx="11" ry="7" fill="#ff7f6e" opacity=".42"/>
    <path d="M112 129 Q120 125 128 129 Q127 136 120 139 Q113 136 112 129 Z" fill="#ee7c86" stroke="#a3434e" strokeWidth="2" strokeLinejoin="round"/>
    <ellipse cx="116.5" cy="130.5" rx="2.6" ry="1.4" fill="#fff" opacity=".7"/>
    <path d="M120 139 v5 M120 144 q-5 9 -14 4 M120 144 q5 9 14 4" fill="none" stroke="#7a3410" strokeWidth="2.6" strokeLinecap="round"/>
    <path className="kal-happy" d="M111 148 q9 14 18 0 q-9 4 -18 0 Z" fill="#e5646f" stroke="#7a3410" strokeWidth="2" strokeLinejoin="round"/>

    {/* bigotes */}
    <g fill="none" stroke="#fff8ee" strokeWidth="2" strokeLinecap="round">
      <path d="M92 137 Q62 130 34 118"/><path d="M92 143 Q60 143 30 141"/><path d="M93 149 Q66 156 42 166"/>
      <path d="M148 137 Q178 130 206 118"/><path d="M148 143 Q180 143 210 141"/><path d="M147 149 Q174 156 198 166"/>
    </g>
    <g fill="#c97a3c"><circle cx="99" cy="140" r="1.4"/><circle cx="97" cy="147" r="1.4"/><circle cx="141" cy="140" r="1.4"/><circle cx="143" cy="147" r="1.4"/></g>

    {/* collar y placa */}
    <path d="M77 159 Q120 188 163 159" fill="none" stroke="#1f4f8f" strokeWidth="11" strokeLinecap="round"/>
    <path d="M79 158 Q120 184 161 158" fill="none" stroke="#4b8ee6" strokeWidth="3" strokeLinecap="round"/>
    <circle cx="120" cy="184" r="12" fill="#fff" stroke="#1f4f8f" strokeWidth="3"/>
    <path d="M117 177 h6 v4 h4 v6 h-4 v4 h-6 v-4 h-4 v-6 h4 Z" fill="#2a78d6"/>
  </g>

  <g className="kal-dots" fill="#3b82f6"><circle cx="196" cy="44" r="5"/><circle cx="212" cy="30" r="6.5"/><circle cx="229" cy="13" r="8"/></g>
		</svg>
	);
}
