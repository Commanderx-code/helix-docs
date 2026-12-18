(() => {
		const theme = (typeof localStorage !== 'undefined' && localStorage.getItem('starlight-theme'));
		if (theme) document.querySelectorAll('starlight-theme-select select').forEach((s) => { s.value = theme; });
	})();