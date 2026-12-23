export default function Navbar() {
	return (
		<header className="navbar bg-base-100 shadow-sm">
			<div className="navbar-start">
				<div className="dropdown">
					<button
						type="button"
						tabIndex={0}
						aria-label="Ouvrir le menu de navigation"
						className="btn btn-ghost lg:hidden"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							aria-hidden="true"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M4 6h16M4 12h16M4 18h16"
							/>
						</svg>
					</button>
					<ul
						tabIndex={0}
						className="menu menu-sm dropdown-content z-10 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
					>
						<li><a href="#accueil">Accueil</a></li>
						<li><a href="#apropos">À propos</a></li>
						<li><a href="#projets">Projets</a></li>
						<li><a href="#contact">Contact</a></li>
					</ul>
				</div>
				<a href="#accueil" className="btn btn-ghost text-xl font-bold">
					Portfolio
				</a>
			</div>

			<nav className="navbar-center hidden lg:flex" aria-label="Navigation principale">
				<ul className="menu menu-horizontal px-1">
					<li><a href="#accueil">Accueil</a></li>
					<li><a href="#apropos">À propos</a></li>
					<li><a href="#projets">Projets</a></li>
					<li><a href="#contact">Contact</a></li>
				</ul>
			</nav>

			<div className="navbar-end">
				<a href="#contact" className="btn btn-primary btn-sm sm:btn-md">
					Me contacter
				</a>
			</div>
		</header>
	);
}
