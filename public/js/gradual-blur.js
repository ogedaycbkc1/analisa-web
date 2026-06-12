// Gradual Blur - Vanilla JS Port
// Based on the React component provided

(function () {
    const DEFAULT_CONFIG = {
        position: 'bottom',
        strength: 2,
        height: '6rem',
        divCount: 5,
        exponential: false,
        zIndex: 1000,
        animated: false,
        duration: '0.3s',
        easing: 'ease-out',
        opacity: 1,
        curve: 'linear',
        responsive: false,
        target: 'parent', // 'parent' or 'page'
        className: '',
        style: {}
    };

    const PRESETS = {
        top: { position: 'top', height: '6rem' },
        bottom: { position: 'bottom', height: '6rem' },
        left: { position: 'left', height: '6rem' },
        right: { position: 'right', height: '6rem' },
        subtle: { height: '4rem', strength: 1, opacity: 0.8, divCount: 3 },
        intense: { height: '10rem', strength: 4, divCount: 8, exponential: true },
        smooth: { height: '8rem', curve: 'bezier', divCount: 10 },
        sharp: { height: '5rem', curve: 'linear', divCount: 4 },
        header: { position: 'top', height: '8rem', curve: 'ease-out' },
        footer: { position: 'bottom', height: '8rem', curve: 'ease-out' },
        sidebar: { position: 'left', height: '6rem', strength: 2.5 },
        'page-header': { position: 'top', height: '10rem', target: 'page', strength: 3 },
        'page-footer': { position: 'bottom', height: '10rem', target: 'page', strength: 3 }
    };

    const CURVE_FUNCTIONS = {
        linear: p => p,
        bezier: p => p * p * (3 - 2 * p),
        'ease-in': p => p * p,
        'ease-out': p => 1 - Math.pow(1 - p, 2),
        'ease-in-out': p => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2)
    };

    // Helper: Merge configs
    const mergeConfigs = (...configs) => Object.assign({}, ...configs);

    // Helper: Get CSS gradient direction
    const getGradientDirection = position =>
        ({
            top: 'to top',
            bottom: 'to bottom',
            left: 'to left',
            right: 'to right'
        })[position] || 'to bottom';

    class GradualBlur {
        constructor(config = {}) {
            // Apply Preset
            let presetConfig = {};
            if (config.preset && PRESETS[config.preset]) {
                presetConfig = PRESETS[config.preset];
            }
            this.config = mergeConfigs(DEFAULT_CONFIG, presetConfig, config);
            this.element = null;
            this.init();
        }

        init() {
            // Inject Styles if needed
            this.injectGlobalStyles();
            this.createDOM();
            this.render();

            // Append to DOM
            if (this.config.target === 'page') {
                document.body.appendChild(this.element);
            } else if (this.config.appendTo) {
                // If a specific parent element is provided (not standard, but good for vanilla usage)
                const parent = document.querySelector(this.config.appendTo);
                if (parent) parent.appendChild(this.element);
            } else {
                // Default: Append to body but treat as absolute if parent isn't specified, user has to handle it manually if not 'page'
                document.body.appendChild(this.element);
            }
        }

        injectGlobalStyles() {
            const styleId = 'gradual-blur-styles';
            if (document.getElementById(styleId)) return;

            const styleElement = document.createElement('style');
            styleElement.id = styleId;
            styleElement.textContent = `
                .gradual-blur { pointer-events: none; transition: opacity 0.3s ease-out; }
                .gradual-blur-parent { overflow: hidden; }
                .gradual-blur-inner { pointer-events: none; position: relative; width: 100%; height: 100%; }
            `;
            document.head.appendChild(styleElement);
        }

        createDOM() {
            this.element = document.createElement('div');
            this.element.className = `gradual-blur ${this.config.target === 'page' ? 'gradual-blur-page' : 'gradual-blur-parent'} ${this.config.className}`;

            this.innerContainer = document.createElement('div');
            this.innerContainer.className = 'gradual-blur-inner';
            this.element.appendChild(this.innerContainer);
        }

        calculateBlurDivs() {
            const { divCount, strength, curve, exponential, position, opacity, animated, duration, easing } = this.config;
            const divs = [];
            const increment = 100 / divCount;
            const curveFunc = CURVE_FUNCTIONS[curve] || CURVE_FUNCTIONS.linear;

            for (let i = 1; i <= divCount; i++) {
                let progress = i / divCount;
                progress = curveFunc(progress);

                let blurValue;
                if (exponential) {
                    blurValue = Math.pow(2, progress * 4) * 0.0625 * strength;
                } else {
                    blurValue = 0.0625 * (progress * divCount + 1) * strength;
                }

                const p1 = Math.round((increment * i - increment) * 10) / 10;
                const p2 = Math.round(increment * i * 10) / 10;
                const p3 = Math.round((increment * i + increment) * 10) / 10;
                const p4 = Math.round((increment * i + increment * 2) * 10) / 10;

                let gradient = `transparent ${p1}%, black ${p2}%`;
                if (p3 <= 100) gradient += `, black ${p3}%`;
                if (p4 <= 100) gradient += `, transparent ${p4}%`;

                const direction = getGradientDirection(position);

                const div = document.createElement('div');
                div.style.position = 'absolute';
                div.style.inset = '0';
                div.style.maskImage = `linear-gradient(${direction}, ${gradient})`;
                div.style.webkitMaskImage = `linear-gradient(${direction}, ${gradient})`;
                div.style.backdropFilter = `blur(${blurValue.toFixed(3)}rem)`;
                div.style.webkitBackdropFilter = `blur(${blurValue.toFixed(3)}rem)`;
                div.style.opacity = opacity;

                if (animated && animated !== 'scroll') {
                    div.style.transition = `backdrop-filter ${duration} ${easing}`;
                }

                divs.push(div);
            }
            return divs;
        }

        render() {
            // Apply Container Styles
            const { position, zIndex, target, height, width, style } = this.config;
            const isVertical = ['top', 'bottom'].includes(position);
            const isHorizontal = ['left', 'right'].includes(position);
            const isPageTarget = target === 'page';

            const baseStyle = {
                position: isPageTarget ? 'fixed' : 'absolute',
                zIndex: isPageTarget ? zIndex + 100 : zIndex,
                // Merge custom styles
                ...style
            };

            // Set inline styles
            Object.assign(this.element.style, baseStyle);

            if (isVertical) {
                this.element.style.height = height;
                this.element.style.width = width || '100%';
                this.element.style[position] = '0';
                this.element.style.left = '0';
                this.element.style.right = '0';
            } else if (isHorizontal) {
                this.element.style.width = width || height;
                this.element.style.height = '100%';
                this.element.style[position] = '0';
                this.element.style.top = '0';
                this.element.style.bottom = '0';
            }

            // Render Inner Blur Divs
            this.innerContainer.innerHTML = ''; // Clear previous
            const blurDivs = this.calculateBlurDivs();
            blurDivs.forEach(d => this.innerContainer.appendChild(d));
        }

        update(newConfig) {
            this.config = mergeConfigs(this.config, newConfig);
            this.render();
        }

        destroy() {
            if (this.element && this.element.parentNode) {
                this.element.parentNode.removeChild(this.element);
            }
        }
    }

    // Expose Global
    window.GradualBlur = GradualBlur;

})();
