module.exports.ensureAuthenticated = (req, res, next) => {
    if (req.session && req.session.userId) {
        next();
    } else {
        res.redirect('/auth/login');
    }
};

module.exports.ensureAdmin = (req, res, next) => {
    if (req.session && req.session.rol === 'admin') {
        next();
    } else {
        res.status(403).send('Acceso denegado: No tienes permisos de administrador.');
    }
};
